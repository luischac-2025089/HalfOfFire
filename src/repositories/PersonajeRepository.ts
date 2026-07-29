import { Personaje } from "../models/Personaje";
import { ClasePersonaje } from "../models/ClasePersonaje";
import { Inventario } from "../models/Inventario";
import { BaseRepository } from "./BaseRepository";
import { SlotInventarioRepository } from "./SlotInventarioRepository";

export class PersonajeRepository extends BaseRepository {

    private readonly slotInventarioRepository =
    new SlotInventarioRepository();

    public async crear(
        personaje: Personaje,
        idUsuario: number
    ): Promise<Personaje> {

        const consulta = `
            INSERT INTO personaje
            (
                id_usuario,
                id_clase,
                nombre,
                nivel,
                experiencia,
                oro,
                vida_actual
            )
            VALUES
            (
                $1,
                $2,
                $3,
                $4,
                $5,
                $6,
                $7
            )
            RETURNING id_personaje;
        `;

        const resultado = await this.consultar(
            consulta,
            [
                idUsuario,
                personaje.getClasePersonaje().getIdClase(),
                personaje.getNombre(),
                personaje.getNivel(),
                personaje.getExperiencia(),
                personaje.getOro(),
                personaje.getVidaActual()
            ]
        );

        const idPersonaje = resultado.rows[0].id_personaje;

        await this.consultar(
            `
            INSERT INTO inventario
            (
                id_personaje,
                capacidad_maxima
            )
            VALUES
            (
                $1,
                $2
            );
            `,
            [
                idPersonaje,
                personaje.getInventario().getCapacidadMaxima()
            ]
        );

        personaje.setIdPersonaje(idPersonaje);

        return personaje;
    }

    public async buscarPorId(
        id: number
    ): Promise<Personaje | null> {

        const consulta = `
            SELECT
                p.*,

                c.nombre AS clase_nombre,
                c.descripcion AS clase_descripcion,
                c.vida_base,
                c.ataque_base,
                c.defensa_base,
                c.velocidad_base,
                c.oro_inicial,

                i.id_inventario,
                i.capacidad_maxima

            FROM personaje p

            INNER JOIN clase_personaje c
                ON p.id_clase = c.id_clase

            INNER JOIN inventario i
                ON p.id_personaje = i.id_personaje

            WHERE p.id_personaje = $1;
        `;

        const fila = await this.consultarUno(
            consulta,
            [id]
        );

        if (!fila) {
            return null;
        }

        const clase = new ClasePersonaje(
            fila.id_clase,
            fila.clase_nombre,
            fila.clase_descripcion,
            fila.vida_base,
            fila.ataque_base,
            fila.defensa_base,
            fila.velocidad_base,
            fila.oro_inicial
        );

        const inventario = new Inventario(
            fila.id_inventario,
            fila.capacidad_maxima
        );

        inventario.setSlots(

            await this.slotInventarioRepository
                .buscarPorInventario(
                    inventario.getIdInventario()
                )

        );

        const personaje = new Personaje(
            fila.id_personaje,
            fila.nombre,
            clase,
            inventario
        );

        personaje.setNivel(fila.nivel);
        personaje.setExperiencia(fila.experiencia);
        personaje.setOro(fila.oro);
        personaje.setVidaActual(fila.vida_actual);

        return personaje;
    }

    public async listar(): Promise<Personaje[]> {

        const consulta = `
            SELECT
                p.*,

                c.nombre AS clase_nombre,
                c.descripcion AS clase_descripcion,
                c.vida_base,
                c.ataque_base,
                c.defensa_base,
                c.velocidad_base,
                c.oro_inicial,

                i.id_inventario,
                i.capacidad_maxima

            FROM personaje p

            INNER JOIN clase_personaje c
                ON p.id_clase = c.id_clase

            INNER JOIN inventario i
                ON p.id_personaje = i.id_personaje

            ORDER BY p.id_personaje;
        `;

        const filas = await this.consultarMuchos(consulta);

        const personajes = [];

        for (const fila of filas) {

            const clase = new ClasePersonaje(
                fila.id_clase,
                fila.clase_nombre,
                fila.clase_descripcion,
                fila.vida_base,
                fila.ataque_base,
                fila.defensa_base,
                fila.velocidad_base,
                fila.oro_inicial
            );

            const inventario = new Inventario(
                fila.id_inventario,
                fila.capacidad_maxima
            );

            inventario.setSlots(

                await this.slotInventarioRepository
                    .buscarPorInventario(
                        inventario.getIdInventario()
                    )

            );

            const personaje = new Personaje(
                fila.id_personaje,
                fila.nombre,
                clase,
                inventario
            );

            personaje.setNivel(fila.nivel);
            personaje.setExperiencia(fila.experiencia);
            personaje.setOro(fila.oro);
            personaje.setVidaActual(fila.vida_actual);

            personajes.push(personaje);

        }

        return personajes;

    }

    public async actualizar(
        personaje: Personaje
    ): Promise<void> {

        const consulta = `
            UPDATE personaje
            SET
                id_clase = $1,
                nombre = $2,
                nivel = $3,
                experiencia = $4,
                oro = $5,
                vida_actual = $6
            WHERE id_personaje = $7;
        `;

        await this.consultar(
            consulta,
            [
                personaje.getClasePersonaje().getIdClase(),
                personaje.getNombre(),
                personaje.getNivel(),
                personaje.getExperiencia(),
                personaje.getOro(),
                personaje.getVidaActual(),
                personaje.getIdPersonaje()
            ]
        );

    }

    public async eliminar(
        id: number
    ): Promise<void> {

        const consulta = `
            DELETE FROM personaje
            WHERE id_personaje = $1;
        `;

        await this.consultar(
            consulta,
            [id]
        );

    }

}