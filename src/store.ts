import { User } from "./types.js";

const users = new Map<string, User>();

/** Add a user to the store. */
export function addUser(user: User): void {
  users.set(user.id, user);
}

/** Find a user by email address. */
export function findByEmail(email: string): User | undefined {
  for (const user of users.values()) {
    if (user.email === email) {
      return user;
    }
  }
  return undefined;
}

/** Find a user by ID. */
export function findById(id: string): User | undefined {
  return users.get(id);
}

/** Clear all users from the store. Used for test isolation. */
export function clearUsers(): void {
  users.clear();
}
