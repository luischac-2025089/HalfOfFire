import { Consola } from "../utils/Consola";

export class MenuTienda {

    public async iniciar(): Promise<void> {

        let opcion = "";

        do {

            console.clear();

            console.log("==============================");
            console.log("       MENÚ TIENDA");
            console.log("==============================");
            console.log("1. Comprar objeto");
            console.log("2. Vender objeto");
            console.log("0. Regresar");
            console.log("==============================");

            opcion = await Consola.leer(
                "Seleccione una opción: "
            );

            switch (opcion) {

                case "1":
                    console.log("Comprar...");
                    break;

                case "2":
                    console.log("Vender...");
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

}