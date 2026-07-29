import { Arma } from "../models/Arma";
import { BaseRepository } from "./BaseRepository";

export class ArmaRepository extends BaseRepository {

    public async listar(): Promise<Arma[]> {

        const consulta = `
            SELECT
                i.id_item,
                i.nombre,
                i.descripcion,
                i.valor_compra,
                i.valor_venta,
                a.id_tipo_arma,
                a.ataque
            FROM arma a
            INNER JOIN item i
                ON a.id_item = i.id_item
            ORDER BY i.id_item;
        `;

        const filas = await this.consultarMuchos(
            consulta
        );

        return filas.map(
            (fila) =>
                new Arma(
                    fila.id_item,
                    fila.nombre,
                    fila.descripcion,
                    fila.valor_compra,
                    fila.valor_venta,
                    fila.id_tipo_arma,
                    fila.ataque
                )
        );

    }

    public async buscarPorId(
        id: number
    ): Promise<Arma | null> {

        const consulta = `
            SELECT
                i.id_item,
                i.nombre,
                i.descripcion,
                i.valor_compra,
                i.valor_venta,
                a.id_tipo_arma,
                a.ataque
            FROM arma a
            INNER JOIN item i
                ON a.id_item = i.id_item
            WHERE a.id_item = $1;
        `;

        const fila = await this.consultarUno(
            consulta,
            [id]
        );

        if (!fila) {
            return null;
        }

        return new Arma(
            fila.id_item,
            fila.nombre,
            fila.descripcion,
            fila.valor_compra,
            fila.valor_venta,
            fila.id_tipo_arma,
            fila.ataque
        );

    }

}