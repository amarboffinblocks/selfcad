import type { User } from "@/types";

import { apiRequest, mockDelay, USE_MOCKS } from "./api-client";
import { mockUser } from "./mocks/user.mock";

export const userService = {
  async me(): Promise<User> {
    if (!USE_MOCKS) return apiRequest<User>("/me");

    await mockDelay(150);
    return mockUser;
  },
};
