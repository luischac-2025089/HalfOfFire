import { conectarBaseDatos } from "./config/database";
import { HttpServer } from "./server/HttpServer";

async function main(): Promise<void> {

    await conectarBaseDatos();

    const servidor =
        new HttpServer();

    servidor.iniciar();

}

main().catch(error => {

    console.error(error);

});