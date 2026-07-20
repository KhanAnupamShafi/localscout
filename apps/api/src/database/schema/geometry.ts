import { customType } from "drizzle-orm/pg-core";

export const geometryPoint = customType<{ data: string; driverData: string }>({
  dataType: () => "geometry(Point, 4326)",
});
