import dotenv from "dotenv";
import { Pool } from "pg";

dotenv.config();

export const pool = new Pool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
});

export async function conectarBaseDatos(): Promise<void> {

    try {

        const cliente = await pool.connect();

        console.log("======================================");
        console.log("Conexión a PostgreSQL establecida.");
        console.log("======================================");

        cliente.release();

    } catch (error) {

        console.error("Error al conectar con PostgreSQL.");
        console.error(error);

        process.exit(1);

    }

}