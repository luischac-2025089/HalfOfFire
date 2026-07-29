import { Item } from "./Item";
import { Personaje } from "./Personaje";

export class Consumible extends Item {

    private static readonly EFECTO_MINIMO: number = 0;

    private idTipoConsumible: number;
    private cantidadEfecto: number;

    constructor(
        idItem: number | null,
        nombre: string,
        descripcion: string,
        valorCompra: number,
        valorVenta: number,
        idTipoConsumible: number,
        cantidadEfecto: number
    ) {

        super(
            idItem,
            nombre,
            descripcion,
            valorCompra,
            valorVenta
        );

        this.validarCantidadEfecto(cantidadEfecto);

        this.idTipoConsumible = idTipoConsumible;
        this.cantidadEfecto = cantidadEfecto;

    }

    public getIdTipoConsumible(): number {
        return this.idTipoConsumible;
    }

    public getCantidadEfecto(): number {
        return this.cantidadEfecto;
    }

    public setIdTipoConsumible(idTipoConsumible: number): void {
        this.idTipoConsumible = idTipoConsumible;
    }

    public setCantidadEfecto(cantidadEfecto: number): void {
        this.validarCantidadEfecto(cantidadEfecto);
        this.cantidadEfecto = cantidadEfecto;
    }

    public usar(personaje: Personaje): void {

        personaje.curar(
            this.cantidadEfecto
        );

    }

    private validarCantidadEfecto(cantidadEfecto: number): void {

        if (cantidadEfecto < Consumible.EFECTO_MINIMO) {
            throw new Error(
                "Error: La cantidad del efecto no puede ser negativa."
            );
        }

    }

}