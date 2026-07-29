import { Consola } from "../utils/Consola";
import { Usuario } from "../models/Usuario";
import { UsuarioRepository } from "../repositories/UsuarioRepository";

export class MenuUsuario {

    private readonly usuarioRepository: UsuarioRepository;

    constructor() {
        this.usuarioRepository = new UsuarioRepository();
    }

    public async iniciar(): Promise<void> {

        let opcion = "";

        do {

            console.clear();

            console.log("==============================");
            console.log("      MENÚ USUARIOS");
            console.log("==============================");
            console.log("1. Crear usuario");
            console.log("2. Buscar por ID");
            console.log("3. Buscar por correo");
            console.log("4. Listar usuarios");
            console.log("5. Actualizar usuario");
            console.log("6. Eliminar usuario");
            console.log("0. Regresar");
            console.log("==============================");

            opcion = await Consola.leer(
                "Seleccione una opción: "
            );

            switch (opcion) {

                case "1":
                    await this.crearUsuario();
                    break;

                case "2":
                    await this.buscarUsuario();
                    break;

                case "3":
                    await this.buscarPorCorreo();
                    break;

                case "4":
                    await this.listarUsuarios();
                    break;

                case "5":
                    await this.actualizarUsuario();
                    break;

                case "6":
                    await this.eliminarUsuario();
                    break;

                case "0":
                    break;

                default:
                    console.log("Opción inválida.");

            }

            if (opcion !== "0") {
                await Consola.leer(
                    "\nPresione ENTER para continuar..."
                );
            }

        } while (opcion !== "0");

    }

    private async crearUsuario(): Promise<void> {

        try {

            const nombre = await Consola.leer(
                "Nombre: "
            );

            const correo = await Consola.leer(
                "Correo: "
            );

            const contrasena = await Consola.leer(
                "Contraseña: "
            );

            const usuario = new Usuario(
                null,
                nombre,
                correo,
                contrasena
            );

            const creado =
                await this.usuarioRepository.crear(
                    usuario
                );

            console.log(
                "\nUsuario creado correctamente."
            );

            console.log(
                "ID:",
                creado.getIdUsuario()
            );

        } catch (error) {

            console.error(
                error instanceof Error
                    ? error.message
                    : error
            );

        }

    }

    private async buscarUsuario(): Promise<void> {

        try {

            const id = Number(
                await Consola.leer("ID: ")
            );

            if (isNaN(id)) {
                console.log("ID inválido.");
                return;
            }

            const usuario =
                await this.usuarioRepository.buscarPorId(
                    id
                );

            if (!usuario) {

                console.log(
                    "\nUsuario no encontrado."
                );

                return;

            }

            console.log(
                `ID: ${usuario.getIdUsuario()}`
            );

            console.log(
                `Nombre: ${usuario.getNombreUsuario()}`
            );

            console.log(
                `Correo: ${usuario.getCorreo()}`
            );

        } catch (error) {

            console.error(
                error instanceof Error
                    ? error.message
                    : error
            );

        }

    }

    private async buscarPorCorreo(): Promise<void> {

        try {

            const correo =
                await Consola.leer(
                    "Correo: "
                );

            const usuario =
                await this.usuarioRepository.buscarPorCorreo(
                    correo
                );

            if (!usuario) {

                console.log(
                    "\nUsuario no encontrado."
                );

                return;

            }

            console.log(
                `ID: ${usuario.getIdUsuario()}`
            );

            console.log(
                `Nombre: ${usuario.getNombreUsuario()}`
            );

            console.log(
                `Correo: ${usuario.getCorreo()}`
            );

        } catch (error) {

            console.error(
                error instanceof Error
                    ? error.message
                    : error
            );

        }

    }

    private async listarUsuarios(): Promise<void> {

        try {

            const usuarios =
                await this.usuarioRepository.listar();

            if (usuarios.length === 0) {

                console.log(
                    "\nNo hay usuarios registrados."
                );

                return;

            }

            console.log("\n===== USUARIOS =====");

            usuarios.forEach((usuario) => {

                console.log(
                    `ID: ${usuario.getIdUsuario()}`
                );

                console.log(
                    `Nombre: ${usuario.getNombreUsuario()}`
                );

                console.log(
                    `Correo: ${usuario.getCorreo()}`
                );

                console.log(
                    "------------------------"
                );

            });

        } catch (error) {

            console.error(
                error instanceof Error
                    ? error.message
                    : error
            );

        }

    }

    private async actualizarUsuario(): Promise<void> {

        try {

            const id = Number(
                await Consola.leer(
                    "ID del usuario: "
                )
            );

            if (isNaN(id)) {
                console.log("ID inválido.");
                return;
            }

            const usuario =
                await this.usuarioRepository.buscarPorId(
                    id
                );

            if (!usuario) {

                console.log(
                    "\nUsuario no encontrado."
                );

                return;

            }

            const nombre =
                await Consola.leer(
                    "Nuevo nombre: "
                );

            const correo =
                await Consola.leer(
                    "Nuevo correo: "
                );

            const contrasena =
                await Consola.leer(
                    "Nueva contraseña: "
                );

            usuario.setNombreUsuario(
                nombre
            );

            usuario.setCorreo(
                correo
            );

            usuario.setContrasena(
                contrasena
            );

            await this.usuarioRepository.actualizar(
                usuario
            );

            console.log(
                "\nUsuario actualizado correctamente."
            );

        } catch (error) {

            console.error(
                error instanceof Error
                    ? error.message
                    : error
            );

        }

    }

    private async eliminarUsuario(): Promise<void> {

        try {

            const id = Number(
                await Consola.leer(
                    "ID del usuario: "
                )
            );

            if (isNaN(id)) {
                console.log("ID inválido.");
                return;
            }

            const usuario =
                await this.usuarioRepository.buscarPorId(
                    id
                );

            if (!usuario) {

                console.log(
                    "\nUsuario no encontrado."
                );

                return;

            }

            await this.usuarioRepository.eliminar(
                id
            );

            console.log(
                "\nUsuario eliminado correctamente."
            );

        } catch (error) {

            console.error(
                error instanceof Error
                    ? error.message
                    : error
            );

        }

    }

}