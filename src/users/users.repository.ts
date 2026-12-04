
import {type NewUser, users, type User} from "../schema.js";
import {eq} from "drizzle-orm";
import {db} from "../db.js";


export class EmailTakenError extends Error {

    email: string;
  constructor(email: string) {
    super(" Email already taken: " + email);
    this.name = "EmailTakenError";
    this.email = email;
  }
}
const UNIQUE_VIOLATION = "23505";

function isUniqueViolationError(error: unknown): boolean {


   if (!(error instanceof Error)) return false;

  const pgError = (error.cause ?? error) as { code?: string };

  return pgError.code === UNIQUE_VIOLATION;

}

export async function createUser({name, email}: NewUser): Promise<User> {
    try {
  const [user] = await db.insert(users).values({ name, email }).returning();
  return user;
 
} catch (error) {
  console.error("Error creating user:", error);
  if (isUniqueViolationError(error)) {
    throw new EmailTakenError(email);
  }
  throw error;
}}

export async function getUserByEmail(email: string): Promise<User | null> {
    
    const [user] = await db.select().from(users).where(eq(users.email, email));
  return user ?? null;
}