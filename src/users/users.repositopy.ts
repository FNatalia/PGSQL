
import {users, type User} from "../schema.js";
import {eq} from "drizzle-orm";
import {db} from "../db.js";


class EmailTakenError extends Error {

    email: string;
  constructor(email: string) {
    super(" Email already taken: " + email);
    this.name = "EmailTakenError";
    this.email = email;
  }
}

export async function createUser(name: string, email: string): Promise<User> {
    try {
  const [user] = await db.insert(users).values({ name, email }).returning();
  return user;
 
} catch (error) {
  console.error("Error creating user:", error);
  throw new EmailTakenError(email);
}}

export async function getUserByEmail(email: string): Promise<User | null> {
    
    const [user] = await db.select().from(users).where(eq(users.email, email));
  return user || null;
}