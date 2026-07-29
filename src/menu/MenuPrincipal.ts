import { Consola } from "../utils/Consola";

import { MenuUsuario } from "./MenuUsuario";
import { MenuPersonaje } from "./MenuPersonaje";
import { MenuClasePersonaje } from "./MenuClasePersonaje";
import { MenuInventario } from "./MenuInventario";
import { MenuEnemigo } from "./MenuEnemigo";
import { MenuCombate } from "./MenuCombate";

export class MenuPrincipal {

    private readonly menuUsuario =
        new MenuUsuario();

    private readonly menuPersonaje =
        new MenuPersonaje();

    private readonly menuClase =
        new MenuClasePersonaje();

    private readonly menuInventario =
        new MenuInventario();

    private readonly menuEnemigo =
        new MenuEnemigo();

    private readonly menuCombate =
        new MenuCombate();

    public async iniciar(): Promise<void> {

        let opcion = "";

        do {

            console.clear();

            console.log("==============================");
            console.log("      HALF OF FIRE");
            console.log("==============================");
            console.log("1. Usuarios");
            console.log("2. Personajes");
            console.log("3. Clases");
            console.log("4. Inventarios");
            console.log("5. Enemigos");
            console.log("6. Combate");
            console.log("0. Salir");
            console.log("==============================");

            opcion = await Consola.leer(
                "Seleccione una opción: "
            );

            try {

                switch (opcion) {

                    case "1":
                        await this.menuUsuario.iniciar();
                        break;

                    case "2":
                        await this.menuPersonaje.iniciar();
                        break;

                    case "3":
                        await this.menuClase.iniciar();
                        break;

                    case "4":
                        await this.menuInventario.iniciar();
                        break;

                    case "5":
                        await this.menuEnemigo.iniciar();
                        break;

                    case "6":
                        await this.menuCombate.iniciar();
                        break;

                    case "0":
                        break;

                    default:

                        console.log(
                            "\nOpción inválida."
                        );

                        await Consola.leer(
                            "\nPresione ENTER para continuar..."
                        );

                }

            } catch (error) {

                console.log(
                    error instanceof Error
                        ? error.message
                        : "Ocurrió un error."
                );

                await Consola.leer(
                    "\nPresione ENTER para continuar..."
                );

            }

        } while (opcion !== "0");

        Consola.cerrar();

        console.log(
            "\n¡Gracias por jugar Half Of Fire!"
        );

    }

}