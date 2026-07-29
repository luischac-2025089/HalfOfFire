import { Personaje } from "./Personaje";
import { Enemigo } from "./Enemigo";
import { EstadoCombate } from "../enums/estadoCombate";

export class Combate {

    private static readonly TURNO_INICIAL: number = 1;

    private readonly idCombate: number;

    private personaje: Personaje;
    private enemigo: Enemigo;

    private turnoActual: number;

    private estado: EstadoCombate;

    private readonly fechaInicio: Date;
    private fechaFin: Date | null;

    constructor(
        idCombate: number,
        personaje: Personaje,
        enemigo: Enemigo
    ) {

        this.idCombate = idCombate;
        this.personaje = personaje;
        this.enemigo = enemigo;

        this.turnoActual = Combate.TURNO_INICIAL;

        this.estado = EstadoCombate.EN_CURSO;

        this.fechaInicio = new Date();
        this.fechaFin = null;

    }

    public getIdCombate(): number {
        return this.idCombate;
    }

    public getPersonaje(): Personaje {
        return this.personaje;
    }

    public getEnemigo(): Enemigo {
        return this.enemigo;
    }

    public getTurnoActual(): number {
        return this.turnoActual;
    }

    public getEstado(): EstadoCombate {
        return this.estado;
    }

    public getFechaInicio(): Date {
        return this.fechaInicio;
    }

    public getFechaFin(): Date | null {
        return this.fechaFin;
    }

    public setTurnoActual(turnoActual: number): void {

        if (turnoActual < Combate.TURNO_INICIAL) {
            throw new Error("Error: El turno no puede ser menor que 1.");
        }

        this.turnoActual = turnoActual;

    }

    public setEstado(estado: EstadoCombate): void {
        this.estado = estado;
    }

    public setFechaFin(fechaFin: Date | null): void {
        this.fechaFin = fechaFin;
    }

}