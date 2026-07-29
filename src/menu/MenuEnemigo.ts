import { Consola } from "../utils/Consola";

import { Enemigo } from "../models/Enemigo";

import { EnemigoRepository } from "../repositories/EnemigoRepository";

export class MenuEnemigo {

    private readonly enemigoRepository: EnemigoRepository;

    constructor() {

        this.enemigoRepository =
            new EnemigoRepository();

    }

    public async iniciar(): Promise<void> {

        let opcion = "";

        do {

            console.clear();

            console.log("==============================");
            console.log("      MENÚ ENEMIGOS");
            console.log("==============================");
            console.log("1. Crear enemigo");
            console.log("2. Buscar por ID");
            console.log("3. Listar enemigos");
            console.log("4. Actualizar enemigo");
            console.log("5. Eliminar enemigo");
            console.log("0. Regresar");
            console.log("==============================");

            opcion = await Consola.leer(
                "Seleccione una opción: "
            );

            switch (opcion) {

                case "1":
                    await this.crearEnemigo();
                    break;

                case "2":
                    await this.buscarEnemigo();
                    break;

                case "3":
                    await this.listarEnemigos();
                    break;

                case "4":
                    await this.actualizarEnemigo();
                    break;

                case "5":
                    await this.eliminarEnemigo();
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

    private async crearEnemigo(): Promise<void> {

        const nombre =
            await Consola.leer("Nombre: ");

        const descripcion =
            await Consola.leer("Descripción: ");

        const nivel = Number(
            await Consola.leer("Nivel: ")
        );

        const vida = Number(
            await Consola.leer("Vida máxima: ")
        );

        const ataque = Number(
            await Consola.leer("Ataque: ")
        );

        const defensa = Number(
            await Consola.leer("Defensa: ")
        );

        const velocidad = Number(
            await Consola.leer("Velocidad: ")
        );

        const oro = Number(
            await Consola.leer("Oro otorgado: ")
        );

        const experiencia = Number(
            await Consola.leer("Experiencia otorgada: ")
        );

        const enemigo = new Enemigo(
            0,
            nombre,
            descripcion,
            nivel,
            vida,
            ataque,
            defensa,
            velocidad,
            oro,
            experiencia
        );

        const creado =
            await this.enemigoRepository.crear(
                enemigo
            );

        console.log("\nEnemigo creado correctamente.");
        console.log("ID:", creado.getIdEnemigo());

    }

    private async buscarEnemigo(): Promise<void> {

        const id = Number(
            await Consola.leer("ID: ")
        );

        const enemigo =
            await this.enemigoRepository.buscarPorId(
                id
            );

        if (!enemigo) {

            console.log("\nEnemigo no encontrado.");
            return;

        }

        console.log("\n===== ENEMIGO =====");
        console.log(`ID: ${enemigo.getIdEnemigo()}`);
        console.log(`Nombre: ${enemigo.getNombre()}`);
        console.log(`Descripción: ${enemigo.getDescripcion()}`);
        console.log(`Nivel: ${enemigo.getNivel()}`);
        console.log(`Vida: ${enemigo.getVidaMaxima()}`);
        console.log(`Ataque: ${enemigo.getAtaque()}`);
        console.log(`Defensa: ${enemigo.getDefensa()}`);
        console.log(`Velocidad: ${enemigo.getVelocidad()}`);
        console.log(`Oro: ${enemigo.getOroOtorgado()}`);
        console.log(`Experiencia: ${enemigo.getExperienciaOtorgada()}`);

    }

    private async listarEnemigos(): Promise<void> {

        const enemigos =
            await this.enemigoRepository.listar();

        if (enemigos.length === 0) {

            console.log("\nNo hay enemigos registrados.");
            return;

        }

        console.log("\n===== ENEMIGOS =====");

        enemigos.forEach((enemigo) => {

            console.log(`ID: ${enemigo.getIdEnemigo()}`);
            console.log(`Nombre: ${enemigo.getNombre()}`);
            console.log(`Nivel: ${enemigo.getNivel()}`);
            console.log(`Vida: ${enemigo.getVidaMaxima()}`);
            console.log(`Ataque: ${enemigo.getAtaque()}`);
            console.log(`Defensa: ${enemigo.getDefensa()}`);
            console.log(`Velocidad: ${enemigo.getVelocidad()}`);
            console.log("------------------------");

        });

    }

    private async actualizarEnemigo(): Promise<void> {

        const id = Number(
            await Consola.leer("ID del enemigo: ")
        );

        const enemigo =
            await this.enemigoRepository.buscarPorId(
                id
            );

        if (!enemigo) {

            console.log("\nEnemigo no encontrado.");
            return;

        }

        const nombre =
            await Consola.leer("Nuevo nombre: ");

        const descripcion =
            await Consola.leer("Nueva descripción: ");

        const nivel = Number(
            await Consola.leer("Nuevo nivel: ")
        );

        const vida = Number(
            await Consola.leer("Nueva vida máxima: ")
        );

        const ataque = Number(
            await Consola.leer("Nuevo ataque: ")
        );

        const defensa = Number(
            await Consola.leer("Nueva defensa: ")
        );

        const velocidad = Number(
            await Consola.leer("Nueva velocidad: ")
        );

        const oro = Number(
            await Consola.leer("Nuevo oro otorgado: ")
        );

        const experiencia = Number(
            await Consola.leer("Nueva experiencia otorgada: ")
        );

        enemigo.setNombre(nombre);
        enemigo.setDescripcion(descripcion);
        enemigo.setNivel(nivel);
        enemigo.setVidaMaxima(vida);
        enemigo.setVidaActual(vida);
        enemigo.setAtaque(ataque);
        enemigo.setDefensa(defensa);
        enemigo.setVelocidad(velocidad);
        enemigo.setOroOtorgado(oro);
        enemigo.setExperienciaOtorgada(experiencia);

        await this.enemigoRepository.actualizar(
            enemigo
        );

        console.log(
            "\nEnemigo actualizado correctamente."
        );

    }

    private async eliminarEnemigo(): Promise<void> {

    const id = Number(
        await Consola.leer("ID del enemigo: ")
    );

    const enemigo =
        await this.enemigoRepository.buscarPorId(
            id
        );

    if (!enemigo) {

        console.log("\nEnemigo no encontrado.");
        return;

    }

    await this.enemigoRepository.eliminar(id);

        console.log(
            "\nEnemigo eliminado correctamente."
        );

    }

}