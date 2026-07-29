import { BaseRepository } from "./BaseRepository";
import { Enemigo } from "../models/Enemigo";

export class EnemigoRepository extends BaseRepository {

    public async crear(
        enemigo: Enemigo
    ): Promise<Enemigo> {

        const consulta = `
            INSERT INTO enemigo
            (
                nombre,
                descripcion,
                nivel,
                vida_maxima,
                ataque,
                defensa,
                velocidad,
                oro_otorgado,
                experiencia_otorgada
            )
            VALUES
            (
                $1,$2,$3,$4,$5,$6,$7,$8,$9
            )
            RETURNING *;
        `;

        const fila = await this.consultarUno(
            consulta,
            [
                enemigo.getNombre(),
                enemigo.getDescripcion(),
                enemigo.getNivel(),
                enemigo.getVidaMaxima(),
                enemigo.getAtaque(),
                enemigo.getDefensa(),
                enemigo.getVelocidad(),
                enemigo.getOroOtorgado(),
                enemigo.getExperienciaOtorgada()
            ]
        );

        return new Enemigo(
            fila.id_enemigo,
            fila.nombre,
            fila.descripcion,
            fila.nivel,
            fila.vida_maxima,
            fila.ataque,
            fila.defensa,
            fila.velocidad,
            fila.oro_otorgado,
            fila.experiencia_otorgada
        );

    }

    public async listar(): Promise<Enemigo[]> {

        const consulta = `
            SELECT *
            FROM enemigo
            ORDER BY id_enemigo;
        `;

        const filas = await this.consultarMuchos(
            consulta
        );

        return filas.map(fila =>

            new Enemigo(
                fila.id_enemigo,
                fila.nombre,
                fila.descripcion,
                fila.nivel,
                fila.vida_maxima,
                fila.ataque,
                fila.defensa,
                fila.velocidad,
                fila.oro_otorgado,
                fila.experiencia_otorgada
            )

        );

    }

    public async actualizar(
        enemigo: Enemigo
    ): Promise<void> {

        const consulta = `
            UPDATE enemigo
            SET
                nombre = $1,
                descripcion = $2,
                nivel = $3,
                vida_maxima = $4,
                ataque = $5,
                defensa = $6,
                velocidad = $7,
                oro_otorgado = $8,
                experiencia_otorgada = $9
            WHERE id_enemigo = $10;
        `;

        await this.consultar(
            consulta,
            [
                enemigo.getNombre(),
                enemigo.getDescripcion(),
                enemigo.getNivel(),
                enemigo.getVidaMaxima(),
                enemigo.getAtaque(),
                enemigo.getDefensa(),
                enemigo.getVelocidad(),
                enemigo.getOroOtorgado(),
                enemigo.getExperienciaOtorgada(),
                enemigo.getIdEnemigo()
            ]
        );

    }

    public async eliminar(
        id: number
    ): Promise<void> {

        const consulta = `
            DELETE FROM enemigo
            WHERE id_enemigo = $1;
        `;

        await this.consultar(
            consulta,
            [id]
        );

    }

    public async buscarPorId(
        id: number
    ): Promise<Enemigo | null> {

        const consulta = `
            SELECT *
            FROM enemigo
            WHERE id_enemigo = $1;
        `;

        const fila = await this.consultarUno(
            consulta,
            [id]
        );

        if (!fila) {
            return null;
        }

        return new Enemigo(
            fila.id_enemigo,
            fila.nombre,
            fila.descripcion,
            fila.nivel,
            fila.vida_maxima,
            fila.ataque,
            fila.defensa,
            fila.velocidad,
            fila.oro_otorgado,
            fila.experiencia_otorgada
        );

    }

}