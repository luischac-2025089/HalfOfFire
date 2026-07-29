import { IService } from "../interfaces/IService";
import { usuarios } from "../data/usuarios";
import { Usuario } from "../models/Usuario";

export class UsuarioService implements IService<Usuario> {

    public obtenerTodos(): Usuario[] {
        return usuarios;
    }

    public obtenerPorId(id: number): Usuario | undefined {

        return usuarios.find(
            usuario => usuario.getIdUsuario() === id
        );

    }

    public agregar(usuario: Usuario): void {

        if (this.obtenerPorId(usuario.getIdUsuario())) {
            throw new Error("Error: Ya existe un usuario con ese ID.");
        }

        usuarios.push(usuario);

    }

    public actualizar(id: number, nuevoUsuario: Usuario): void {

        const indice = usuarios.findIndex(
            usuario => usuario.getIdUsuario() === id
        );

        if (indice === -1) {
            throw new Error("Error: Usuario no encontrado.");
        }

        usuarios[indice] = nuevoUsuario;

    }

    public eliminar(id: number): void {

        const indice = usuarios.findIndex(
            usuario => usuario.getIdUsuario() === id
        );

        if (indice === -1) {
            throw new Error("Error: Usuario no encontrado.");
        }

        usuarios.splice(indice, 1);

    }

    public buscarPorNombre(nombre: string): Usuario[] {

        return usuarios.filter(
            usuario => usuario.getNombre().toLowerCase().includes(nombre.toLowerCase())
        );

    }

}