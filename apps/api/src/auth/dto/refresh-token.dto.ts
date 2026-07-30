import { ApiProperty } from "@nestjs/swagger";
import { IsString, MinLength } from "class-validator";

export class RefreshTokenDto {
  @ApiProperty({ description: "Opaque refresh token issued at login or register" })
  @IsString()
  @MinLength(32)
  readonly refreshToken!: string;
}
