import { Injectable } from "@nestjs/common";
import { and, eq, gt, isNull } from "drizzle-orm";
import { DatabaseService } from "../database/database.service";
import type { DbExecutor } from "../database/drizzle";
import {
  type NewRefreshToken,
  type RefreshToken,
  refreshTokens,
} from "../database/schema/refresh-tokens";

@Injectable()
export class AuthRepository {
  constructor(private readonly database: DatabaseService) {}

  createRefreshToken = async (
    input: Pick<NewRefreshToken, "userId" | "tokenHash" | "expiresAt">,
    executor: DbExecutor = this.database.db,
  ): Promise<RefreshToken> => {
    const [refreshToken] = await executor.insert(refreshTokens).values(input).returning();

    return refreshToken;
  };

  findValidRefreshTokenByHash = async (tokenHash: string): Promise<RefreshToken | undefined> => {
    const now = new Date();

    const [refreshToken] = await this.database.db
      .select()
      .from(refreshTokens)
      .where(
        and(
          eq(refreshTokens.tokenHash, tokenHash),
          isNull(refreshTokens.revokedAt),
          gt(refreshTokens.expiresAt, now),
        ),
      )
      .limit(1);

    return refreshToken;
  };

  /**
   * Atomically revokes a valid refresh token and returns the row.
   * Concurrent refresh requests racing on the same token: only one succeeds.
   */
  revokeValidRefreshTokenByHash = async (
    tokenHash: string,
    executor: DbExecutor = this.database.db,
  ): Promise<RefreshToken | undefined> => {
    const now = new Date();

    const [refreshToken] = await executor
      .update(refreshTokens)
      .set({ revokedAt: new Date() })
      .where(
        and(
          eq(refreshTokens.tokenHash, tokenHash),
          isNull(refreshTokens.revokedAt),
          gt(refreshTokens.expiresAt, now),
        ),
      )
      .returning();

    return refreshToken;
  };

  revokeRefreshTokenById = async (
    id: string,
    executor: DbExecutor = this.database.db,
  ): Promise<void> => {
    await executor
      .update(refreshTokens)
      .set({ revokedAt: new Date() })
      .where(eq(refreshTokens.id, id));
  };

  revokeAllForUser = async (userId: string): Promise<void> => {
    await this.database.db
      .update(refreshTokens)
      .set({ revokedAt: new Date() })
      .where(and(eq(refreshTokens.userId, userId), isNull(refreshTokens.revokedAt)));
  };
}
