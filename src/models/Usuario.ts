import { Personaje } from "./Personaje";

export class Usuario {

    private static ultimoId: number = 0;

    private idUsuario: number;
    private nombreUsuario: string;
    private correo: string;
    private password: string;
    private fechaRegistro: Date;
    private personajes: Personaje[];

    constructor(
        nombreUsuario: string,
        correo: string,
        password: string
    ) {
        this.idUsuario = ++Usuario.ultimoId;
        this.nombreUsuario = nombreUsuario;
        this.correo = correo;
        this.password = password;
        this.fechaRegistro = new Date();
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

    public getPassword(): string {
        return this.password;
    }

    public getFechaRegistro(): Date {
        return this.fechaRegistro;
    }

    public getPersonajes(): Personaje[] {
        return this.personajes;
    }

    public setNombreUsuario(nombreUsuario: string): void {
        this.nombreUsuario = nombreUsuario;
    }

    public setCorreo(correo: string): void {
        this.correo = correo;
    }

    public setPassword(password: string): void {
        this.password = password;
    }

    public agregarPersonaje(personaje: Personaje): void {
        this.personajes.push(personaje);
    }

    public eliminarPersonaje(idPersonaje: number): boolean {
        const indice = this.personajes.findIndex(
            personaje => personaje.getIdPersonaje() === idPersonaje
        );

        if (indice === -1) {
            return false;
        }

        this.personajes.splice(indice, 1);
        return true;
    }

    public buscarPersonaje(idPersonaje: number): Personaje | undefined {
        return this.personajes.find(
            personaje => personaje.getIdPersonaje() === idPersonaje
        );
    }

    public listarPersonajes(): Personaje[] {
        return [...this.personajes];
    }
}