import { Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import type { Env } from "../../config/env.schema";
import { UsersRepository } from "../../users/users.repository";
import type { AuthenticatedUser, JwtPayload } from "../types/auth.types";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    config: ConfigService<Env, true>,
    private readonly usersRepository: UsersRepository,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: config.getOrThrow("JWT_ACCESS_SECRET", { infer: true }),
    });
  }

  validate = async (payload: JwtPayload): Promise<AuthenticatedUser> => {
    const user = await this.usersRepository.findActiveById(payload.sub);

    if (!user) {
      throw new UnauthorizedException("User account is unavailable");
    }

    return {
      id: user.id,
      email: user.email,
      role: user.role,
    };
  };
}
