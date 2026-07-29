import { Consola } from "../utils/Consola";

import { Personaje } from "../models/Personaje";
import { Inventario } from "../models/Inventario";

import { PersonajeRepository } from "../repositories/PersonajeRepository";
import { ClasePersonajeRepository } from "../repositories/ClasePersonajeRepository";

export class MenuPersonaje {

    private readonly personajeRepository: PersonajeRepository;
    private readonly claseRepository: ClasePersonajeRepository;

    constructor() {

        this.personajeRepository =
            new PersonajeRepository();

        this.claseRepository =
            new ClasePersonajeRepository();

    }

    public async iniciar(): Promise<void> {

        let opcion = "";

        do {

            console.clear();

            console.log("==============================");
            console.log("     MENÚ PERSONAJES");
            console.log("==============================");
            console.log("1. Crear personaje");
            console.log("2. Buscar por ID");
            console.log("3. Listar personajes");
            console.log("4. Actualizar personaje");
            console.log("5. Eliminar personaje");
            console.log("0. Regresar");
            console.log("==============================");

            opcion = await Consola.leer(
                "Seleccione una opción: "
            );

            try {

                switch (opcion) {

                    case "1":
                        await this.crearPersonaje();
                        break;

                    case "2":
                        await this.buscarPersonaje();
                        break;

                    case "3":
                        await this.listarPersonajes();
                        break;

                    case "4":
                        await this.actualizarPersonaje();
                        break;

                    case "5":
                        await this.eliminarPersonaje();
                        break;

                    case "0":
                        break;

                    default:
                        console.log("Opción inválida.");

                }

            } catch (error) {

                if (error instanceof Error) {
                    console.log(error.message);
                } else {
                    console.log("Ocurrió un error.");
                }

            }

            if (opcion !== "0") {

                await Consola.leer(
                    "\nPresione ENTER para continuar..."
                );

            }

        } while (opcion !== "0");

    }

    private async crearPersonaje(): Promise<void> {

        const idUsuario = Number(
            await Consola.leer(
                "ID del usuario: "
            )
        );

        const nombre = await Consola.leer(
            "Nombre del personaje: "
        );

        const clases =
            await this.claseRepository.obtenerTodas();

        console.log("\n===== CLASES DISPONIBLES =====");

        clases.forEach((clase) => {

            console.log(
                `${clase.getIdClase()}. ${clase.getNombre()}`
            );

        });

        const idClase = Number(
            await Consola.leer(
                "\nSeleccione una clase: "
            )
        );

        const clase =
            await this.claseRepository.obtenerPorId(
                idClase
            );

        if (!clase) {

            console.log(
                "\nLa clase no existe."
            );

            return;

        }

        const inventario =
            new Inventario(
                0,
                20
            );

        const personaje =
            new Personaje(
                0,
                nombre,
                clase,
                inventario
            );

        const personajeCreado =
            await this.personajeRepository.crear(
                personaje,
                idUsuario
            );

        console.log(
            "\nPersonaje creado correctamente."
        );

        console.log(
            `ID: ${personajeCreado.getIdPersonaje()}`
        );

        console.log(
            `Nombre: ${personajeCreado.getNombre()}`
        );

        console.log(
            `Clase: ${clase.getNombre()}`
        );

    }

    private async buscarPersonaje(): Promise<void> {

        const id = Number(
            await Consola.leer(
                "ID del personaje: "
            )
        );

        const personaje =
            await this.personajeRepository.buscarPorId(
                id
            );

        if (!personaje) {

            console.log(
                "\nPersonaje no encontrado."
            );

            return;

        }

        console.log("\n===== PERSONAJE =====");

        console.log(
            `ID: ${personaje.getIdPersonaje()}`
        );

        console.log(
            `Nombre: ${personaje.getNombre()}`
        );

        console.log(
            `Clase: ${personaje.getClasePersonaje().getNombre()}`
        );

        console.log(
            `Nivel: ${personaje.getNivel()}`
        );

        console.log(
            `Vida: ${personaje.getVidaActual()}/${personaje.getVidaMaxima()}`
        );

        console.log(
            `Oro: ${personaje.getOro()}`
        );

        console.log(
            `Experiencia: ${personaje.getExperiencia()}`
        );

    }

    private async listarPersonajes(): Promise<void> {

        const personajes =
            await this.personajeRepository.listar();

        if (personajes.length === 0) {

            console.log(
                "\nNo hay personajes registrados."
            );

            return;

        }

        console.log("\n===== PERSONAJES =====");

        personajes.forEach((personaje) => {

            console.log(
                `ID: ${personaje.getIdPersonaje()}`
            );

            console.log(
                `Nombre: ${personaje.getNombre()}`
            );

            console.log(
                `Clase: ${personaje.getClasePersonaje().getNombre()}`
            );

            console.log(
                `Nivel: ${personaje.getNivel()}`
            );

            console.log(
                `Vida: ${personaje.getVidaActual()}/${personaje.getVidaMaxima()}`
            );

            console.log(
                `Oro: ${personaje.getOro()}`
            );

            console.log(
                "----------------------------"
            );

        });

    }

    private async actualizarPersonaje(): Promise<void> {

        const id = Number(
            await Consola.leer(
                "ID del personaje: "
            )
        );

        const personaje =
            await this.personajeRepository.buscarPorId(
                id
            );

        if (!personaje) {

            console.log(
                "\nPersonaje no encontrado."
            );

            return;

        }

        const nombre = await Consola.leer(
            "Nuevo nombre: "
        );

        const clases =
            await this.claseRepository.obtenerTodas();

        console.log("\n===== CLASES =====");

        clases.forEach((clase) => {

            console.log(
                `${clase.getIdClase()}. ${clase.getNombre()}`
            );

        });

        const idClase = Number(
            await Consola.leer(
                "\nNueva clase: "
            )
        );

        const clase =
            await this.claseRepository.obtenerPorId(
                idClase
            );

        if (!clase) {

            console.log(
                "\nLa clase no existe."
            );

            return;

        }

        personaje.setNombre(nombre);
        personaje.setClasePersonaje(clase);

        await this.personajeRepository.actualizar(
            personaje
        );

        console.log(
            "\nPersonaje actualizado correctamente."
        );

    }

    private async eliminarPersonaje(): Promise<void> {

        const id = Number(
            await Consola.leer(
                "ID del personaje: "
            )
        );

        const personaje =
            await this.personajeRepository.buscarPorId(
                id
            );

        if (!personaje) {

            console.log(
                "\nPersonaje no encontrado."
            );

            return;

        }

        await this.personajeRepository.eliminar(
            id
        );

        console.log(
            "\nPersonaje eliminado correctamente."
        );

    }

}