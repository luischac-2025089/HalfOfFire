import { Consola } from "../utils/Consola";
import { ClasePersonajeRepository } from "../repositories/ClasePersonajeRepository";

export class MenuClasePersonaje {

    private readonly claseRepository =
        new ClasePersonajeRepository();

    public async iniciar(): Promise<void> {

        let opcion = "";

        do {

            console.clear();

            console.log("==============================");
            console.log("    MENÚ CLASES");
            console.log("==============================");
            console.log("1. Buscar por ID");
            console.log("2. Listar clases");
            console.log("0. Regresar");
            console.log("==============================");

            opcion = await Consola.leer(
                "Seleccione una opción: "
            );

            try {

                switch (opcion) {

                    case "1":
                        await this.buscarClase();
                        break;

                    case "2":
                        await this.listarClases();
                        break;

                    case "0":
                        break;

                    default:
                        console.log("Opción inválida.");

                }

            } catch (error) {

                console.log(
                    error instanceof Error
                        ? error.message
                        : "Ocurrió un error."
                );

            }

            if (opcion !== "0") {

                await Consola.leer(
                    "\nPresione ENTER para continuar..."
                );

            }

        } while (opcion !== "0");

    }

    private async buscarClase(): Promise<void> {

        const id = Number(
            await Consola.leer(
                "ID de la clase: "
            )
        );

        const clase =
            await this.claseRepository.obtenerPorId(
                id
            );

        if (!clase) {

            console.log(
                "\nClase no encontrada."
            );

            return;

        }

        console.log("\n===== CLASE =====");

        console.log(
            `ID: ${clase.getIdClase()}`
        );

        console.log(
            `Nombre: ${clase.getNombre()}`
        );

        console.log(
            `Descripción: ${clase.getDescripcion()}`
        );

        console.log(
            `Vida Base: ${clase.getVidaBase()}`
        );

        console.log(
            `Ataque Base: ${clase.getAtaqueBase()}`
        );

        console.log(
            `Defensa Base: ${clase.getDefensaBase()}`
        );

        console.log(
            `Velocidad Base: ${clase.getVelocidadBase()}`
        );

        console.log(
            `Oro Inicial: ${clase.getOroInicial()}`
        );

    }

    private async listarClases(): Promise<void> {

        const clases =
            await this.claseRepository.obtenerTodas();

        if (clases.length === 0) {

            console.log(
                "\nNo hay clases registradas."
            );

            return;

        }

        console.log("\n===== CLASES =====");

        clases.forEach((clase) => {

            console.log(
                `ID: ${clase.getIdClase()}`
            );

            console.log(
                `Nombre: ${clase.getNombre()}`
            );

            console.log(
                `Descripción: ${clase.getDescripcion()}`
            );

            console.log(
                `Vida: ${clase.getVidaBase()}`
            );

            console.log(
                `Ataque: ${clase.getAtaqueBase()}`
            );

            console.log(
                `Defensa: ${clase.getDefensaBase()}`
            );

            console.log(
                `Velocidad: ${clase.getVelocidadBase()}`
            );

            console.log(
                `Oro Inicial: ${clase.getOroInicial()}`
            );

            console.log(
                "------------------------------"
            );

        });

    }

}