import type { UserRole } from "@localscout/types";

export type RlsContext = {
  userId?: string;
  role?: UserRole;
  bypass?: boolean;
};
