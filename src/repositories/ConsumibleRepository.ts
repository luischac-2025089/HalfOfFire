import { Consumible } from "../models/Consumible";
import { BaseRepository } from "./BaseRepository";

export class ConsumibleRepository extends BaseRepository {

    public async listar(): Promise<Consumible[]> {

        const consulta = `
            SELECT
                i.id_item,
                i.nombre,
                i.descripcion,
                i.valor_compra,
                i.valor_venta,
                c.id_tipo_consumible,
                c.cantidad_efecto
            FROM consumible c
            INNER JOIN item i
                ON c.id_item = i.id_item
            ORDER BY i.id_item;
        `;

        const filas =
            await this.consultarMuchos(
                consulta
            );

        return filas.map(
            fila =>
                new Consumible(
                    fila.id_item,
                    fila.nombre,
                    fila.descripcion,
                    fila.valor_compra,
                    fila.valor_venta,
                    fila.id_tipo_consumible,
                    fila.cantidad_efecto
                )
        );

    }

    public async buscarPorId(
        id: number
    ): Promise<Consumible | null> {

        const consulta = `
            SELECT
                i.id_item,
                i.nombre,
                i.descripcion,
                i.valor_compra,
                i.valor_venta,
                c.id_tipo_consumible,
                c.cantidad_efecto
            FROM consumible c
            INNER JOIN item i
                ON c.id_item = i.id_item
            WHERE c.id_item = $1;
        `;

        const fila =
            await this.consultarUno(
                consulta,
                [id]
            );

        if (!fila) {
            return null;
        }

        return new Consumible(
            fila.id_item,
            fila.nombre,
            fila.descripcion,
            fila.valor_compra,
            fila.valor_venta,
            fila.id_tipo_consumible,
            fila.cantidad_efecto
        );

    }

}