import { Inventario } from "../models/Inventario";
import { BaseRepository } from "./BaseRepository";

export class InventarioRepository extends BaseRepository {

    public async crear(
        inventario: Inventario,
        idPersonaje: number
    ): Promise<Inventario> {

        const consulta = `
            INSERT INTO inventario
            (
                id_personaje,
                capacidad_maxima
            )
            VALUES
            (
                $1,
                $2
            )
            RETURNING *;
        `;

        const resultado = await this.consultar(
            consulta,
            [
                idPersonaje,
                inventario.getCapacidadMaxima()
            ]
        );

        const fila = resultado.rows[0];

        return new Inventario(
            fila.id_inventario,
            fila.capacidad_maxima
        );

    }

    public async buscarPorId(
        id: number
    ): Promise<Inventario | null> {

        const consulta = `
            SELECT *
            FROM inventario
            WHERE id_inventario = $1;
        `;

        const fila = await this.consultarUno(
            consulta,
            [id]
        );

        if (!fila) {
            return null;
        }

        return new Inventario(
            fila.id_inventario,
            fila.capacidad_maxima
        );

    }

    public async buscarPorPersonaje(
        idPersonaje: number
    ): Promise<Inventario | null> {

        const consulta = `
            SELECT *
            FROM inventario
            WHERE id_personaje = $1;
        `;

        const fila = await this.consultarUno(
            consulta,
            [idPersonaje]
        );

        if (!fila) {
            return null;
        }

        return new Inventario(
            fila.id_inventario,
            fila.capacidad_maxima
        );

    }

    public async listar(): Promise<Inventario[]> {

        const consulta = `
            SELECT *
            FROM inventario
            ORDER BY id_inventario;
        `;

        const filas = await this.consultarMuchos(
            consulta
        );

        return filas.map(
            fila =>
                new Inventario(
                    fila.id_inventario,
                    fila.capacidad_maxima
                )
        );

    }

    public async actualizar(
        inventario: Inventario
    ): Promise<void> {

        const consulta = `
            UPDATE inventario
            SET capacidad_maxima = $1
            WHERE id_inventario = $2;
        `;

        await this.consultar(
            consulta,
            [
                inventario.getCapacidadMaxima(),
                inventario.getIdInventario()
            ]
        );

    }

    public async eliminar(
        id: number
    ): Promise<void> {

        const consulta = `
            DELETE FROM inventario
            WHERE id_inventario = $1;
        `;

        await this.consultar(
            consulta,
            [id]
        );

    }

}