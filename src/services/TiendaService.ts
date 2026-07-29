import { Item } from "../models/Item";
import { Personaje } from "../models/Personaje";

export class TiendaService {

    public comprarItem(
        personaje: Personaje,
        item: Item
    ): void {

        if (
            personaje.getOro() < item.getValorCompra()
        ) {
            throw new Error(
                "Error: Oro insuficiente para comprar el objeto."
            );
        }

        personaje.gastarOro(
            item.getValorCompra()
        );

    }

    public venderItem(
        personaje: Personaje,
        item: Item
    ): void {

        personaje.ganarOro(
            item.getValorVenta()
        );

    }

    public puedeComprar(
        personaje: Personaje,
        item: Item
    ): boolean {

        return (
            personaje.getOro() >=
            item.getValorCompra()
        );

    }

}