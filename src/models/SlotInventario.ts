import { Arma } from "./Arma";
import { Armadura } from "./Armadura";
import { Item } from "./Item";

export class SlotInventario {

    private static readonly CANTIDAD_MINIMA: number = 1;

    private readonly idSlot: number;
    private item: Item;
    private cantidad: number;
    private equipado: boolean;

    constructor(
        idSlot: number,
        item: Item,
        cantidad: number,
        equipado: boolean = false
    ) {

        this.validarCantidad(item, cantidad);

        this.idSlot = idSlot;
        this.item = item;
        this.cantidad = cantidad;
        this.equipado = equipado;

    }

    public getIdSlot(): number {
        return this.idSlot;
    }

    public getItem(): Item {
        return this.item;
    }

    public getCantidad(): number {
        return this.cantidad;
    }

    public getEquipado(): boolean {
        return this.equipado;
    }

    public setCantidad(cantidad: number): void {
        this.validarCantidad(this.item, cantidad);
        this.cantidad = cantidad;
    }

    public setEquipado(equipado: boolean): void {
        this.equipado = equipado;
    }

    private validarCantidad(
        item: Item,
        cantidad: number
    ): void {

        if (cantidad < SlotInventario.CANTIDAD_MINIMA) {
            throw new Error(
                "Error: La cantidad debe ser mayor o igual a 1."
            );
        }

        if (
            (item instanceof Arma || item instanceof Armadura)
            && cantidad > 1
        ) {
            throw new Error(
                "Error: Las armas y armaduras solo pueden ocupar una unidad por slot."
            );
        }

    }

}