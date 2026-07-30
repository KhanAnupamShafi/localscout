import type { AuthResponse } from "@localscout/types";
import { ConflictException, Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from "bcrypt";
import type { Env } from "../config/env.schema";
import { DatabaseService } from "../database/database.service";
import type { DbExecutor } from "../database/drizzle";
import type { User } from "../database/schema/users";
import { UsersRepository } from "../users/users.repository";
import { AuthRepository } from "./auth.repository";
import type { AuthenticatedUser, JwtPayload } from "./types/auth.types";
import { expiresAtFromDuration, generateRefreshToken, hashRefreshToken } from "./utils/token.utils";

const BCRYPT_ROUNDS = 12;

@Injectable()
export class AuthService {
  constructor(
    private readonly authRepository: AuthRepository,
    private readonly usersRepository: UsersRepository,
    private readonly database: DatabaseService,
    private readonly jwtService: JwtService,
    private readonly config: ConfigService<Env, true>,
  ) {}

  register = async (email: string, password: string): Promise<AuthResponse> => {
    const normalizedEmail = email.toLowerCase();

    if (await this.usersRepository.emailExists(normalizedEmail)) {
      throw new ConflictException("Email is already registered");
    }

    const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);

    return this.database.db.transaction(async (tx) => {
      const user = await this.usersRepository.create(
        {
          email: normalizedEmail,
          passwordHash,
        },
        tx,
      );

      return this.issueAuthResponse(user, tx);
    });
  };

  login = async (email: string, password: string): Promise<AuthResponse> => {
    const user = await this.usersRepository.findActiveByEmail(email);

    if (!user) {
      throw new UnauthorizedException("Invalid email or password");
    }

    const passwordMatches = await bcrypt.compare(password, user.passwordHash);

    if (!passwordMatches) {
      throw new UnauthorizedException("Invalid email or password");
    }

    return this.issueAuthResponse(user);
  };

  refresh = async (refreshToken: string): Promise<AuthResponse> => {
    const tokenHash = hashRefreshToken(refreshToken);

    return this.database.db.transaction(async (tx) => {
      const storedToken = await this.authRepository.revokeValidRefreshTokenByHash(tokenHash, tx);

      if (!storedToken) {
        throw new UnauthorizedException("Invalid or expired refresh token");
      }

      const user = await this.usersRepository.findActiveById(storedToken.userId, tx);

      if (!user) {
        throw new UnauthorizedException("User account is unavailable");
      }

      return this.issueAuthResponse(user, tx);
    });
  };

  logout = async (userId: string): Promise<void> => {
    await this.authRepository.revokeAllForUser(userId);
  };

  getProfile = async (user: AuthenticatedUser): Promise<AuthenticatedUser> => {
    const activeUser = await this.usersRepository.findActiveById(user.id);

    if (!activeUser) {
      throw new UnauthorizedException("User account is unavailable");
    }

    return {
      id: activeUser.id,
      email: activeUser.email,
      role: activeUser.role,
    };
  };

  private issueAuthResponse = async (user: User, executor?: DbExecutor): Promise<AuthResponse> => {
    const accessToken = await this.createAccessToken(user);
    const refreshToken = await this.createRefreshToken(user.id, executor);

    return {
      id: user.id,
      email: user.email,
      role: user.role,
      accessToken,
      refreshToken,
    };
  };

  private createAccessToken = async (user: User): Promise<string> => {
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    return this.jwtService.signAsync(payload, {
      secret: this.config.getOrThrow("JWT_ACCESS_SECRET", { infer: true }),
      expiresIn: this.config.getOrThrow("JWT_ACCESS_EXPIRES_IN", { infer: true }),
    });
  };

  private createRefreshToken = async (userId: string, executor?: DbExecutor): Promise<string> => {
    const refreshToken = generateRefreshToken();
    const refreshExpiresIn = this.config.getOrThrow("JWT_REFRESH_EXPIRES_IN", { infer: true });

    await this.authRepository.createRefreshToken(
      {
        userId,
        tokenHash: hashRefreshToken(refreshToken),
        expiresAt: expiresAtFromDuration(refreshExpiresIn),
      },
      executor,
    );

    return refreshToken;
  };
}
