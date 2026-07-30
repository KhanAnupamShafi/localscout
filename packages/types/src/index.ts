export type HealthStatus = "ok";

export type UserRole = "user" | "business_owner" | "administrator";

export type AuthUser = {
  id: string;
  email: string;
  role: UserRole;
};

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

export type AuthResponse = AuthUser & AuthTokens;
