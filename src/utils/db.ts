import pg, { Pool } from "pg";


// Ensure DATABASE_URL exists
const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) {
throw new Error("Missing DATABASE_URL in environment");
}


console.log("PG_URI =", DATABASE_URL);


const pool: Pool = new Pool({
connectionString: DATABASE_URL,
ssl: { rejectUnauthorized: false },
});


export default pool;
