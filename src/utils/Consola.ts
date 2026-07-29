import readline from "node:readline/promises";
import { stdin, stdout } from "node:process";

export class Consola {

    private static readonly teclado =
        readline.createInterface({
            input: stdin,
            output: stdout
        });

    public static async leer(
        mensaje: string
    ): Promise<string> {

        return await this.teclado.question(
            mensaje
        );

    }

    public static cerrar(): void {
        this.teclado.close();
    }

}