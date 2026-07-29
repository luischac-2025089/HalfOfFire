import { Item } from "./Item";

export class Arma extends Item {

    private static readonly ATAQUE_MINIMO: number = 0;

    private idTipoArma: number;
    private ataque: number;

    constructor(
        idItem: number | null,
        nombre: string,
        descripcion: string,
        valorCompra: number,
        valorVenta: number,
        idTipoArma: number,
        ataque: number
    ) {

        super(
            idItem,
            nombre,
            descripcion,
            valorCompra,
            valorVenta
        );

        this.validarAtaque(ataque);

        this.idTipoArma = idTipoArma;
        this.ataque = ataque;

    }

    public getIdTipoArma(): number {
        return this.idTipoArma;
    }

    public getAtaque(): number {
        return this.ataque;
    }

    public setIdTipoArma(idTipoArma: number): void {
        this.idTipoArma = idTipoArma;
    }

    public setAtaque(ataque: number): void {
        this.validarAtaque(ataque);
        this.ataque = ataque;
    }

    private validarAtaque(ataque: number): void {

        if (ataque < Arma.ATAQUE_MINIMO) {
            throw new Error(
                "Error: El ataque no puede ser negativo."
            );
        }

    }

}