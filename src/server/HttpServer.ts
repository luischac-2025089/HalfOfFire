import {
    createServer,
    IncomingMessage,
    ServerResponse
} from "http";

import { Router } from "./Router";

export class HttpServer {

    private readonly router =
        new Router();

    public iniciar(): void {

        const servidor = createServer(

            async (
                request: IncomingMessage,
                response: ServerResponse
            ) => {

                await this.router.manejar(
                    request,
                    response
                );

            }

        );

        servidor.listen(3000, () => {

            console.log(
                "Servidor iniciado en http://localhost:3000"
            );

        });

    }

}