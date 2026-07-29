import { IncomingMessage, ServerResponse } from "http";

import { EnemigoRepository } from "../repositories/EnemigoRepository";

export class EnemigoRoute {

    private readonly repository =
        new EnemigoRepository();

    public async manejar(
        request: IncomingMessage,
        response: ServerResponse
    ): Promise<void> {

        try {

            if (
                request.method === "GET" &&
                request.url === "/enemigos"
            ) {

                const enemigos =
                    await this.repository.listar();

                response.writeHead(
                    200,
                    {
                        "Content-Type": "application/json"
                    }
                );

                response.end(
                    JSON.stringify(enemigos)
                );

                return;

            }

            const url = request.url ?? "";

            if (
                request.method === "GET" &&
                url.startsWith("/enemigos/")
            ) {

                const id = Number(
                    url.split("/")[2]
                );

                const enemigo =
                    await this.repository.buscarPorId(id);

                if (!enemigo) {

                    response.writeHead(
                        404,
                        {
                            "Content-Type": "application/json"
                        }
                    );

                    response.end(
                        JSON.stringify({
                            mensaje: "Enemigo no encontrado."
                        })
                    );

                    return;

                }

                response.writeHead(
                    200,
                    {
                        "Content-Type": "application/json"
                    }
                );

                response.end(
                    JSON.stringify(enemigo)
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

        } catch (error) {

            response.writeHead(
                500,
                {
                    "Content-Type": "application/json"
                }
            );

            response.end(
                JSON.stringify({
                    mensaje:
                        error instanceof Error
                            ? error.message
                            : "Error interno."
                })
            );

        }

    }

}