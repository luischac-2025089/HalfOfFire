import { Personaje } from "./Personaje";

export class Usuario {

    private static readonly LONGITUD_MINIMA_CONTRASENA: number = 6;

    private readonly idUsuario: number;
    private nombreUsuario: string;
    private correo: string;
    private contrasena: string;
    private personajes: Personaje[];

    constructor(
        idUsuario: number,
        nombreUsuario: string,
        correo: string,
        contrasena: string
    ) {

        this.validarNombreUsuario(nombreUsuario);
        this.validarCorreo(correo);
        this.validarContrasena(contrasena);

        this.idUsuario = idUsuario;
        this.nombreUsuario = nombreUsuario;
        this.correo = correo;
        this.contrasena = contrasena;
        this.personajes = [];
    }

    public getIdUsuario(): number {
        return this.idUsuario;
    }

    public getNombreUsuario(): string {
        return this.nombreUsuario;
    }

    public getCorreo(): string {
        return this.correo;
    }

    public getContrasena(): string {
        return this.contrasena;
    }

    public getPersonajes(): Personaje[] {
        return this.personajes;
    }

    public setNombreUsuario(nombreUsuario: string): void {
        this.validarNombreUsuario(nombreUsuario);
        this.nombreUsuario = nombreUsuario;
    }

    public setCorreo(correo: string): void {
        this.validarCorreo(correo);
        this.correo = correo;
    }

    public setContrasena(contrasena: string): void {
        this.validarContrasena(contrasena);
        this.contrasena = contrasena;
    }

    public setPersonajes(personajes: Personaje[]): void {
        this.personajes = personajes;
    }

    private validarNombreUsuario(nombreUsuario: string): void {
        if (nombreUsuario.trim().length === 0) {
            throw new Error("Error: El nombre de usuario no puede estar vacío.");
        }
    }

    private validarCorreo(correo: string): void {
        if (correo.trim().length === 0) {
            throw new Error("Error: El correo no puede estar vacío.");
        }

        if (!correo.includes("@")) {
            throw new Error("Error: El correo no es válido.");
        }
    }

    private validarContrasena(contrasena: string): void {
        if (contrasena.length < Usuario.LONGITUD_MINIMA_CONTRASENA) {
            throw new Error(
                `Error: La contraseña debe tener al menos ${Usuario.LONGITUD_MINIMA_CONTRASENA} caracteres.`
            );
        }
    }

}