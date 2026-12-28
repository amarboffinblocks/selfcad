export type LicenseType = "free" | "pro";

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string | null;
  license: LicenseType;
  credits: number;
}
