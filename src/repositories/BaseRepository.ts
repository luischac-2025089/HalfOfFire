import { pool } from "../config/database";
import { QueryResult } from "pg";

export abstract class BaseRepository {

    protected async consultar(
        consulta: string,
        parametros: any[] = []
    ): Promise<QueryResult<any>> {

        return await pool.query(
            consulta,
            parametros
        );

    }

    protected async consultarUno(
        consulta: string,
        parametros: any[] = []
    ): Promise<any | null> {

        const resultado = await this.consultar(
            consulta,
            parametros
        );

        if (resultado.rows.length === 0) {
            return null;
        }

        return resultado.rows[0];

    }

    protected async consultarMuchos(
        consulta: string,
        parametros: any[] = []
    ): Promise<any[]> {

        const resultado = await this.consultar(
            consulta,
            parametros
        );

        return resultado.rows;

    }

    protected async ejecutarTransaccion(
        callback: (client: any) => Promise<void>
    ): Promise<void> {

        const client = await pool.connect();

        try {

            await client.query("BEGIN");

            await callback(client);

            await client.query("COMMIT");

        } catch (error) {

            await client.query("ROLLBACK");

            throw error;

        } finally {

            client.release();

        }

    }

}