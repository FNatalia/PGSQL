

import { createUser, getUserByEmail } from "./users/users.repositopy.js";
import { pool } from "./db.js";

async function main(): Promise<void> {
    const newUser = await createUser("John Doe", "john.doe@example.com");
    console.log("New user created:", newUser);

    const foundUser = await getUserByEmail("john.doe@example.com");
    console.log("Found user:", foundUser);

    await pool.end();
}

main().catch((err) => {
    console.error("Error:", err);
    process.exit(1);
});