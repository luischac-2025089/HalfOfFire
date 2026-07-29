import { IncomingMessage } from "http";

export function leerBody(
    request: IncomingMessage
): Promise<any> {

    return new Promise(
        (resolve, reject) => {

            let datos = "";

            request.on(
                "data",
                parte => {

                    datos += parte;

                }
            );


            request.on(
                "end",
                () => {

                    try {

                        const json =
                            datos.length > 0
                                ? JSON.parse(datos)
                                : {};

                        resolve(json);

                    } catch(error) {

                        reject(error);

                    }

                }
            );


        }
    );

}