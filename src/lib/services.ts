// The final service catalogue is intentionally empty until the client approves
// exact public service names and descriptions. Do not invent catalogue entries.
export const services = [] as const;

export type ServiceSlug = (typeof services)[number]["slug"];
