import { Item } from "./Item";
import { RarezaItem } from "../enums/rarezaItem";
import { TipoArmadura } from "../enums/tipoArmadura";

export class Armadura extends Item {

    private defensaExtra: number;
    private tipoArmadura: TipoArmadura;

    constructor(
        nombre: string,
        descripcion: string,
        rareza: RarezaItem,
        valorVenta: number,
        defensaExtra: number,
        tipoArmadura: TipoArmadura
    ) {
        super(
            nombre,
            descripcion,
            rareza,
            valorVenta
        );

        this.validarDefensaExtra(defensaExtra);

        this.defensaExtra = defensaExtra;
        this.tipoArmadura = tipoArmadura;
    }

    public getDefensaExtra(): number {
        return this.defensaExtra;
    }

    public getTipoArmadura(): TipoArmadura {
        return this.tipoArmadura;
    }

    public setDefensaExtra(defensaExtra: number): void {
        this.validarDefensaExtra(defensaExtra);
        this.defensaExtra = defensaExtra;
    }

    private validarDefensaExtra(defensaExtra: number): void {
        if (defensaExtra < 0) {
            throw new Error("La defensa adicional de la armadura no puede ser negativa.");
        }
    }

}