import { Combate } from "./Combate";

export class HistorialCombate {

    private readonly idHistorial: number;
    private combate: Combate;
    private readonly fechaRegistro: Date;

    constructor(
        idHistorial: number,
        combate: Combate
    ) {

        this.idHistorial = idHistorial;
        this.combate = combate;
        this.fechaRegistro = new Date();

    }

    public getIdHistorial(): number {
        return this.idHistorial;
    }

    public getCombate(): Combate {
        return this.combate;
    }

    public getFechaRegistro(): Date {
        return this.fechaRegistro;
    }

    public setCombate(combate: Combate): void {
        this.combate = combate;
    }

}