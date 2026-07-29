import { Item } from "./Item";

export class Armadura extends Item {

    private static readonly DEFENSA_MINIMA: number = 0;
    private static readonly DEFENSA_MAXIMA: number = 200;

    private idTipoArmadura: number;
    private defensa: number;

    constructor(
        idItem: number | null,
        nombre: string,
        descripcion: string,
        valorCompra: number,
        valorVenta: number,
        idTipoArmadura: number,
        defensa: number
    ) {

        super(
            idItem,
            nombre,
            descripcion,
            valorCompra,
            valorVenta
        );

        this.validarDefensa(defensa);

        this.idTipoArmadura = idTipoArmadura;
        this.defensa = defensa;

    }

    public getIdTipoArmadura(): number {
        return this.idTipoArmadura;
    }

    public getDefensa(): number {
        return this.defensa;
    }

    public setIdTipoArmadura(idTipoArmadura: number): void {
        this.idTipoArmadura = idTipoArmadura;
    }

    public setDefensa(defensa: number): void {
        this.validarDefensa(defensa);
        this.defensa = defensa;
    }

    private validarDefensa(defensa: number): void {

        if (
            defensa < Armadura.DEFENSA_MINIMA ||
            defensa > Armadura.DEFENSA_MAXIMA
        ) {
            throw new Error(
                `Error: La defensa debe estar entre ${Armadura.DEFENSA_MINIMA} y ${Armadura.DEFENSA_MAXIMA}.`
            );
        }

    }

}