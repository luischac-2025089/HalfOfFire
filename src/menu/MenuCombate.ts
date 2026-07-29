import { Consola } from "../utils/Consola";

import { Personaje } from "../models/Personaje";
import { Enemigo } from "../models/Enemigo";

import { PersonajeRepository } from "../repositories/PersonajeRepository";
import { EnemigoRepository } from "../repositories/EnemigoRepository";

import { CombateService } from "../services/CombateService";

export class MenuCombate {

    private readonly personajeRepository: PersonajeRepository;
    private readonly enemigoRepository: EnemigoRepository;
    private readonly combateService: CombateService;

    constructor() {

        this.personajeRepository =
            new PersonajeRepository();

        this.enemigoRepository =
            new EnemigoRepository();

        this.combateService =
            new CombateService();

    }

    public async iniciar(): Promise<void> {

        let opcion = "";

        do {

            console.clear();

            console.log("==============================");
            console.log("        COMBATE");
            console.log("==============================");
            console.log("1. Iniciar combate");
            console.log("0. Regresar");
            console.log("==============================");

            opcion = await Consola.leer(
                "Seleccione una opción: "
            );

            switch (opcion) {

                case "1":
                    await this.iniciarCombate();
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

    private async iniciarCombate(): Promise<void> {

        console.clear();

        console.log("==============================");
        console.log("     INICIAR COMBATE");
        console.log("==============================");

        const personajes =
            await this.personajeRepository.listar();

        if (personajes.length === 0) {

            console.log(
                "\nNo existen personajes registrados."
            );

            return;

        }

        console.log("\nPERSONAJES");

        personajes.forEach((personaje) => {

            console.log(
                `${personaje.getIdPersonaje()} - ${personaje.getNombre()} (Nivel ${personaje.getNivel()})`
            );

        });

        const idPersonaje = Number(
            await Consola.leer(
                "\nSeleccione el ID del personaje: "
            )
        );

        const personaje =
            await this.personajeRepository.buscarPorId(
                idPersonaje
            );

        if (!personaje) {

            console.log(
                "\nPersonaje no encontrado."
            );

            return;

        }

        const enemigos =
            await this.enemigoRepository.listar();

        if (enemigos.length === 0) {

            console.log(
                "\nNo existen enemigos registrados."
            );

            return;

        }

        console.log("\nENEMIGOS");

        enemigos.forEach((enemigo) => {

            console.log(
                `${enemigo.getIdEnemigo()} - ${enemigo.getNombre()} (Nivel ${enemigo.getNivel()})`
            );

        });

        const idEnemigo = Number(
            await Consola.leer(
                "\nSeleccione el ID del enemigo: "
            )
        );

        const enemigo =
            await this.enemigoRepository.buscarPorId(
                idEnemigo
            );

        if (!enemigo) {

            console.log(
                "\nEnemigo no encontrado."
            );

            return;

        }

        console.clear();

        this.combateService.iniciarCombate(
            personaje,
            enemigo
        );

        await this.personajeRepository.actualizar(
            personaje
        );

    }

}