import type { UserRole } from "@localscout/types";
import { ApiProperty } from "@nestjs/swagger";

export class AuthResponseDto {
  @ApiProperty({ format: "uuid" })
  readonly id!: string;

  @ApiProperty({ example: "scout@example.com" })
  readonly email!: string;

  @ApiProperty({ enum: ["user", "business_owner", "administrator"] })
  readonly role!: UserRole;

  @ApiProperty({ description: "Short-lived JWT access token" })
  readonly accessToken!: string;

  @ApiProperty({ description: "Long-lived opaque refresh token" })
  readonly refreshToken!: string;
}

export class AuthUserResponseDto {
  @ApiProperty({ format: "uuid" })
  readonly id!: string;

  @ApiProperty({ example: "scout@example.com" })
  readonly email!: string;

  @ApiProperty({ enum: ["user", "business_owner", "administrator"] })
  readonly role!: UserRole;
}
