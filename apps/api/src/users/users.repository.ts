import { Injectable } from "@nestjs/common";
import { eq, isNull } from "drizzle-orm";
import { DatabaseService } from "../database/database.service";
import type { DbExecutor } from "../database/drizzle";
import { type NewUser, type User, users } from "../database/schema/users";

@Injectable()
export class UsersRepository {
  constructor(private readonly database: DatabaseService) {}

  findByEmail = async (email: string): Promise<User | undefined> => {
    const [user] = await this.database.db
      .select()
      .from(users)
      .where(eq(users.email, email.toLowerCase()))
      .limit(1);

    return user;
  };

  findById = async (id: string): Promise<User | undefined> => {
    const [user] = await this.database.db.select().from(users).where(eq(users.id, id)).limit(1);

    return user;
  };

  findActiveById = async (
    id: string,
    executor: DbExecutor = this.database.db,
  ): Promise<User | undefined> => {
    const [user] = await executor.select().from(users).where(eq(users.id, id)).limit(1);

    if (!user || user.deletedAt !== null) {
      return undefined;
    }

    return user;
  };

  create = async (
    input: Pick<NewUser, "email" | "passwordHash" | "role">,
    executor: DbExecutor = this.database.db,
  ): Promise<User> => {
    const [user] = await executor
      .insert(users)
      .values({
        email: input.email.toLowerCase(),
        passwordHash: input.passwordHash,
        role: input.role ?? "user",
      })
      .returning();

    return user;
  };

  emailExists = async (email: string): Promise<boolean> => {
    const [user] = await this.database.db
      .select({ id: users.id })
      .from(users)
      .where(eq(users.email, email.toLowerCase()))
      .limit(1);

    return user !== undefined;
  };

  findActiveByEmail = async (email: string): Promise<User | undefined> => {
    const [user] = await this.database.db
      .select()
      .from(users)
      .where(eq(users.email, email.toLowerCase()))
      .limit(1);

    if (!user || user.deletedAt !== null) {
      return undefined;
    }

    return user;
  };

  listActive = async (): Promise<User[]> => {
    return this.database.db.select().from(users).where(isNull(users.deletedAt));
  };
}
