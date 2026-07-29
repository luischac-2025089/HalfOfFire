import { ClasePersonaje } from "./ClasePersonaje";
import { Inventario } from "./Inventario";

export class Personaje {

    private static readonly VIDA_ACTUAL_MINIMA: number = 0;
    private static readonly NIVEL_INICIAL: number = 1;
    private static readonly EXPERIENCIA_INICIAL: number = 0;
    private static readonly ORO_MINIMO: number = 0;

    private idPersonaje: number | null;

    private nombre: string;
    private clasePersonaje: ClasePersonaje;
    private inventario: Inventario;

    private vidaActual: number;
    private vidaMaxima: number;

    private nivel: number;
    private experiencia: number;
    private oro: number;

    constructor(
        idPersonaje: number | null,
        nombre: string,
        clasePersonaje: ClasePersonaje,
        inventario: Inventario
    ) {

        this.validarNombre(nombre);

        this.idPersonaje = idPersonaje;
        this.nombre = nombre;
        this.clasePersonaje = clasePersonaje;
        this.inventario = inventario;

        this.nivel = Personaje.NIVEL_INICIAL;

        this.vidaMaxima =
            this.calcularVidaMaxima();

        this.vidaActual =
            this.vidaMaxima;
        this.experiencia = Personaje.EXPERIENCIA_INICIAL;
        this.oro = clasePersonaje.getOroInicial();

    }

    public getIdPersonaje(): number | null {
        return this.idPersonaje;
    }

    public getNombre(): string {
        return this.nombre;
    }

    public getClasePersonaje(): ClasePersonaje {
        return this.clasePersonaje;
    }

    public getInventario(): Inventario {
        return this.inventario;
    }

    public getVidaActual(): number {
        return this.vidaActual;
    }

    public getVidaMaxima(): number {
        return this.vidaMaxima;
    }

    public getNivel(): number {
        return this.nivel;
    }

    public getExperiencia(): number {
        return this.experiencia;
    }

    public getOro(): number {
        return this.oro;
    }

    public getAtaqueTotal(): number {

        const arma = this.inventario.getArmaEquipada();

        if (arma) {
            return this.clasePersonaje.getAtaqueBase() + arma.getAtaque();
        }

        return this.clasePersonaje.getAtaqueBase();

    }

    public getDefensaTotal(): number {

        const armadura = this.inventario.getArmaduraEquipada();

        if (armadura) {
            return this.clasePersonaje.getDefensaBase() + armadura.getDefensa();
        }

        return this.clasePersonaje.getDefensaBase();

    }

    public getVelocidadTotal(): number {
        return this.clasePersonaje.getVelocidadBase();
    }

    public setIdPersonaje(idPersonaje: number): void {

        if (idPersonaje <= 0) {
            throw new Error(
                "Error: El id del personaje debe ser válido."
            );
        }

        this.idPersonaje = idPersonaje;

    }

    public setNombre(nombre: string): void {
        this.validarNombre(nombre);
        this.nombre = nombre;
    }

    public setInventario(inventario: Inventario): void {
        this.inventario = inventario;
    }

    public setVidaActual(vidaActual: number): void {
        this.validarVidaActual(vidaActual);
        this.vidaActual = vidaActual;
    }

    public setVidaMaxima(): void {

        this.vidaMaxima =
            this.calcularVidaMaxima();

        if (this.vidaActual > this.vidaMaxima) {
            this.vidaActual = this.vidaMaxima;
        }

    }

    public setNivel(nivel: number): void {

        this.validarNivel(nivel);

        this.nivel = nivel;

        this.setVidaMaxima();

    }

    public setExperiencia(experiencia: number): void {
        this.validarExperiencia(experiencia);
        this.experiencia = experiencia;
    }

    public setClasePersonaje(
        clasePersonaje: ClasePersonaje
    ): void {

        this.clasePersonaje = clasePersonaje;

        this.vidaMaxima =
            this.calcularVidaMaxima();

        if (this.vidaActual > this.vidaMaxima) {
            this.vidaActual = this.vidaMaxima;
        }

    }

    public setOro(oro: number): void {
        this.validarOro(oro);
        this.oro = oro;
    }

    public recibirDanio(cantidad: number): void {

        this.vidaActual -= cantidad;

        if (this.vidaActual < Personaje.VIDA_ACTUAL_MINIMA) {
            this.vidaActual = Personaje.VIDA_ACTUAL_MINIMA;
        }

    }

    public curar(cantidad: number): void {

        this.vidaActual += cantidad;

        if (this.vidaActual > this.vidaMaxima) {
            this.vidaActual = this.vidaMaxima;
        }

    }

    public estaVivo(): boolean {
        return this.vidaActual > 0;
    }

    public ganarExperiencia(
        cantidad: number
    ): void {

        this.experiencia += cantidad;

        this.subirNivel();

    }

    public ganarOro(cantidad: number): void {
        this.oro += cantidad;
    }

    public gastarOro(cantidad: number): void {

        if (cantidad > this.oro) {
            throw new Error("Error: El personaje no tiene suficiente oro.");
        }

        this.oro -= cantidad;

    }

    private validarNombre(nombre: string): void {

        if (nombre.trim().length === 0) {
            throw new Error("Error: El nombre del personaje no puede estar vacío.");
        }

    }

    private validarVidaActual(vidaActual: number): void {

        if (
            vidaActual < Personaje.VIDA_ACTUAL_MINIMA ||
            vidaActual > this.vidaMaxima
        ) {
            throw new Error("Error: La vida actual debe estar entre 0 y la vida máxima.");
        }

    }

    private validarVidaMaxima(vidaMaxima: number): void {

        if (vidaMaxima <= 0) {
            throw new Error("Error: La vida máxima debe ser mayor que 0.");
        }

    }

    private validarNivel(nivel: number): void {

        if (nivel < Personaje.NIVEL_INICIAL) {
            throw new Error("Error: El nivel no puede ser menor que 1.");
        }

    }

    private validarExperiencia(experiencia: number): void {

        if (experiencia < Personaje.EXPERIENCIA_INICIAL) {
            throw new Error("Error: La experiencia no puede ser negativa.");
        }

    }

    private validarOro(oro: number): void {

        if (oro < Personaje.ORO_MINIMO) {
            throw new Error("Error: El oro no puede ser negativo.");
        }

    }

    private subirNivel(): void {

        while (
            this.experiencia >=
            this.nivel * 100
        ) {

            this.experiencia -=
                this.nivel * 100;

            this.nivel++;

            this.vidaMaxima =
                this.calcularVidaMaxima();

            this.vidaActual =
                this.vidaMaxima;

            console.log(
                `\n¡${this.nombre} subió al nivel ${this.nivel}!`
            );

        }

    }

    private calcularVidaMaxima(): number {

        return (
            this.clasePersonaje.getVidaBase() +
            ((this.nivel - 1) * 20)
        );

    }

}