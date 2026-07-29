import { ClasePersonaje } from "../models/ClasePersonaje";
import { BaseRepository } from "./BaseRepository";

export class ClasePersonajeRepository extends BaseRepository {

    public async obtenerTodas(): Promise<ClasePersonaje[]> {

        const consulta = `
            SELECT
                id_clase,
                nombre,
                descripcion,
                vida_base,
                ataque_base,
                defensa_base,
                velocidad_base,
                oro_inicial
            FROM clase_personaje
            ORDER BY id_clase;
        `;

        const filas = await this.consultarMuchos(
            consulta
        );

        return filas.map(
            (fila) =>
                new ClasePersonaje(
                    fila.id_clase,
                    fila.nombre,
                    fila.descripcion,
                    fila.vida_base,
                    fila.ataque_base,
                    fila.defensa_base,
                    fila.velocidad_base,
                    fila.oro_inicial
                )
        );

    }

    public async obtenerPorId(
        id: number
    ): Promise<ClasePersonaje | null> {

        const consulta = `
            SELECT
                id_clase,
                nombre,
                descripcion,
                vida_base,
                ataque_base,
                defensa_base,
                velocidad_base,
                oro_inicial
            FROM clase_personaje
            WHERE id_clase = $1;
        `;

        const fila = await this.consultarUno(
            consulta,
            [id]
        );

        if (!fila) {
            return null;
        }

        return new ClasePersonaje(
            fila.id_clase,
            fila.nombre,
            fila.descripcion,
            fila.vida_base,
            fila.ataque_base,
            fila.defensa_base,
            fila.velocidad_base,
            fila.oro_inicial
        );

    }

}