import { IncomingMessage, ServerResponse } from "http";
import { leerBody } from "../utils/BodyReader";
import { ClasePersonajeRepository } from "../repositories/ClasePersonajeRepository";
import { Inventario } from "../models/Inventario";
import { Personaje } from "../models/Personaje";
import { PersonajeRepository } from "../repositories/PersonajeRepository";

export class PersonajeRoute {

    private readonly repository =
        new PersonajeRepository();

    private readonly claseRepository =
        new ClasePersonajeRepository();


    public async manejar(
        request: IncomingMessage,
        response: ServerResponse
    ): Promise<void> {

        try {

            const url = request.url ?? "";


            // GET /personajes
            if (
                request.method === "GET" &&
                url === "/personajes"
            ) {

                const personajes =
                    await this.repository.listar();


                response.writeHead(
                    200,
                    {
                        "Content-Type": "application/json"
                    }
                );


                response.end(
                    JSON.stringify(personajes)
                );

                return;

            }

            // POST /personajes
            if (
                request.method === "POST" &&
                url === "/personajes"
            ) {

                const body = await leerBody(request);


                const clase =
                    await this.claseRepository.obtenerPorId(
                        body.idClase
                    );


                if (!clase) {

                    response.writeHead(
                        404,
                        {
                            "Content-Type": "application/json"
                        }
                    );

                    response.end(
                        JSON.stringify({
                            mensaje:
                                "La clase del personaje no existe."
                        })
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
                        null,
                        body.nombre,
                        clase,
                        inventario
                    );


                const creado =
                    await this.repository.crear(
                        personaje,
                        body.idUsuario
                    );


                response.writeHead(
                    201,
                    {
                        "Content-Type": "application/json"
                    }
                );


                response.end(
                    JSON.stringify(creado)
                );


                return;

            }

            // GET /personajes/:id
            if (
                request.method === "GET" &&
                url.startsWith("/personajes/")
            ) {

                const id = Number(
                    url.split("/")[2]
                );


                const personaje =
                    await this.repository.buscarPorId(id);


                if (!personaje) {

                    response.writeHead(
                        404,
                        {
                            "Content-Type": "application/json"
                        }
                    );


                    response.end(
                        JSON.stringify({
                            mensaje:
                                "Personaje no encontrado."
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
                    JSON.stringify(personaje)
                );


                return;

            }

            // PUT /personajes/:id
            if (
                request.method === "PUT" &&
                url.startsWith("/personajes/")
            ) {

                const id = Number(
                    url.split("/")[2]
                );


                const personaje =
                    await this.repository.buscarPorId(id);


                if (!personaje) {

                    response.writeHead(
                        404,
                        {
                            "Content-Type": "application/json"
                        }
                    );

                    response.end(
                        JSON.stringify({
                            mensaje:
                                "Personaje no encontrado."
                        })
                    );

                    return;

                }


                const body =
                    await leerBody(request);


                if (body.nombre) {

                    personaje.setNombre(
                        body.nombre
                    );

                }


                if (body.idClase) {

                    const clase =
                        await this.claseRepository.obtenerPorId(
                            body.idClase
                        );


                    if (!clase) {

                        response.writeHead(
                            404,
                            {
                                "Content-Type": "application/json"
                            }
                        );

                        response.end(
                            JSON.stringify({
                                mensaje:
                                    "La clase no existe."
                            })
                        );

                        return;

                    }


                    personaje.setClasePersonaje(
                        clase
                    );

                }


                if (body.nivel !== undefined) {

                    personaje.setNivel(
                        body.nivel
                    );

                }


                if (body.experiencia !== undefined) {

                    personaje.setExperiencia(
                        body.experiencia
                    );

                }


                if (body.oro !== undefined) {

                    personaje.setOro(
                        body.oro
                    );

                }


                if (body.vidaActual !== undefined) {

                    personaje.setVidaActual(
                        body.vidaActual
                    );

                }


                await this.repository.actualizar(
                    personaje
                );


                response.writeHead(
                    200,
                    {
                        "Content-Type": "application/json"
                    }
                );


                response.end(
                    JSON.stringify({
                        mensaje:
                            "Personaje actualizado correctamente."
                    })
                );


                return;

            }

             // DELETE /personajes/:id
            if (
                request.method === "DELETE" &&
                url.startsWith("/personajes/")
            ) {

                const id = Number(
                    url.split("/")[2]
                );


                const personaje =
                    await this.repository.buscarPorId(id);


                if (!personaje) {

                    response.writeHead(
                        404,
                        {
                            "Content-Type": "application/json"
                        }
                    );


                    response.end(
                        JSON.stringify({
                            mensaje:
                                "Personaje no encontrado."
                        })
                    );


                    return;

                }


                await this.repository.eliminar(
                    id
                );


                response.writeHead(
                    200,
                    {
                        "Content-Type": "application/json"
                    }
                );


                response.end(
                    JSON.stringify({
                        mensaje:
                            "Personaje eliminado correctamente."
                    })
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
                    mensaje:
                        "Ruta no encontrada."
                })
            );


        } catch(error) {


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