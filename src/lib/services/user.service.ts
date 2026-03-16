import type { User, UserRegistration } from "$lib/types/user";
import { API_PATH, post } from "$lib/utils/http-utils";

export async function createUser(user: UserRegistration): Promise<User> {
  return await post(API_PATH.User, user);
}
