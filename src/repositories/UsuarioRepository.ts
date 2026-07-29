import { Usuario } from "../models/Usuario";
import { BaseRepository } from "./BaseRepository";

export class UsuarioRepository extends BaseRepository {

    public async crear(usuario: Usuario): Promise<Usuario> {


        const usuarioExistente = await this.buscarPorCorreo(
            usuario.getCorreo()
        );


        if(usuarioExistente){

            return usuarioExistente;

        }


        const consulta = `
            INSERT INTO usuario
            (
                nombre_usuario,
                correo,
                contrasena
            )
            VALUES
            (
                $1,
                $2,
                $3
            )
            RETURNING id_usuario;
        `;


        const resultado = await this.consultar(
            consulta,
            [
                usuario.getNombreUsuario(),
                usuario.getCorreo(),
                usuario.getContrasena()
            ]
        );


        return new Usuario(
            resultado.rows[0].id_usuario,
            usuario.getNombreUsuario(),
            usuario.getCorreo(),
            usuario.getContrasena()
        );

    }

    public async buscarPorId(
        id: number
    ): Promise<Usuario | null> {

        const consulta = `
            SELECT *
            FROM usuario
            WHERE id_usuario = $1;
        `;

        const fila = await this.consultarUno(
            consulta,
            [id]
        );

        if (!fila) {
            return null;
        }

        return new Usuario(
            fila.id_usuario,
            fila.nombre_usuario,
            fila.correo,
            fila.contrasena
        );

    }

    public async buscarPorCorreo(
        correo: string
    ): Promise<Usuario | null> {

        const consulta = `
            SELECT *
            FROM usuario
            WHERE correo = $1;
        `;

        const fila = await this.consultarUno(
            consulta,
            [correo]
        );

        if (!fila) {
            return null;
        }

        return new Usuario(
            fila.id_usuario,
            fila.nombre_usuario,
            fila.correo,
            fila.contrasena
        );

    }

    public async listar(): Promise<Usuario[]> {

        const consulta = `
            SELECT *
            FROM usuario
            ORDER BY id_usuario;
        `;

        const filas = await this.consultarMuchos(
            consulta
        );

        return filas.map(
            (fila) =>
                new Usuario(
                    fila.id_usuario,
                    fila.nombre_usuario,
                    fila.correo,
                    fila.contrasena
                )
        );

    }

    public async actualizar(
        usuario: Usuario
    ): Promise<void> {

        const consulta = `
            UPDATE usuario
            SET
                nombre_usuario = $1,
                correo = $2,
                contrasena = $3
            WHERE id_usuario = $4;
        `;

        await this.consultar(
            consulta,
            [
                usuario.getNombreUsuario(),
                usuario.getCorreo(),
                usuario.getContrasena(),
                usuario.getIdUsuario()
            ]
        );

    }

    public async eliminar(
        id: number
    ): Promise<void> {

        const consulta = `
            DELETE FROM usuario
            WHERE id_usuario = $1;
        `;

        await this.consultar(
            consulta,
            [id]
        );

    }

}