import { Item } from "../models/Item";
import { BaseRepository } from "./BaseRepository";

export class ItemRepository extends BaseRepository {

    public async listar(): Promise<Record<string, unknown>[]> {

        const consulta = `
            SELECT *
            FROM item
            ORDER BY id_item;
        `;

        return await this.consultarMuchos(
            consulta
        );

    }

    public async buscarPorId(
        id: number
    ): Promise<Record<string, unknown> | null> {

        const consulta = `
            SELECT *
            FROM item
            WHERE id_item = $1;
        `;

        return await this.consultarUno(
            consulta,
            [id]
        );

    }

}