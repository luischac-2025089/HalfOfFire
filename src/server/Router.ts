import { IncomingMessage, ServerResponse } from "http";
import { PersonajeRoute } from "../routes/PersonajeRoute";
import { EnemigoRoute } from "../routes/EnemigoRoute";

export class Router {

    private readonly enemigoRoute =
        new EnemigoRoute();

    private readonly personajeRoute =
        new PersonajeRoute();

    public async manejar(
        request: IncomingMessage,
        response: ServerResponse
    ): Promise<void> {

        const url = request.url ?? "";

        if (url.startsWith("/enemigos")) {

            await this.enemigoRoute.manejar(
                request,
                response
            );

            return;

        }

        if (url.startsWith("/personajes")) {

            await this.personajeRoute.manejar(
                request,
                response
            );

            return;

        }

        response.writeHead(
            404,
            {
                "Content-Type": "application/json"
            }
        );

        response.end(

            JSON.stringify({
                mensaje: "Ruta no encontrada."
            })

        );

    }

}