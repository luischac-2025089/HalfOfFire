import { Usuario } from "../models/Usuario";

export class UsuarioMapper {

    public static toModel(fila: any): Usuario {

        return new Usuario(
            fila.id_usuario,
            fila.nombre_usuario,
            fila.correo,
            fila.contrasena
        );

    }

}