import { Item } from "./Item";
import { RarezaItem } from "../enums/rarezaItem";
import { TipoArma } from "../enums/tipoArma";

export class Arma extends Item {

    private ataqueExtra: number;
    private tipoArma: TipoArma;

    constructor(
        nombre: string,
        descripcion: string,
        rareza: RarezaItem,
        valorVenta: number,
        ataqueExtra: number,
        tipoArma: TipoArma
    ) {
        super(
            nombre,
            descripcion,
            rareza,
            valorVenta
        );

        this.validarAtaqueExtra(ataqueExtra);

        this.ataqueExtra = ataqueExtra;
        this.tipoArma = tipoArma;
    }

    public getAtaqueExtra(): number {
        return this.ataqueExtra;
    }

    public getTipoArma(): TipoArma {
        return this.tipoArma;
    }

    public setAtaqueExtra(ataqueExtra: number): void {
        this.validarAtaqueExtra(ataqueExtra);
        this.ataqueExtra = ataqueExtra;
    }

    private validarAtaqueExtra(ataqueExtra: number): void {
        if (ataqueExtra < 0) {
            throw new Error("El ataque adicional del arma no puede ser negativo.");
        }
    }

}