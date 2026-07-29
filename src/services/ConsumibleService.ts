import { IService } from "../interfaces/IService";
import { consumibles } from "../data/consumible";
import { Consumible } from "../models/Consumible";
import { TipoConsumible } from "../enums/tipoConsumible";

export class ConsumibleService implements IService<Consumible> {

    public obtenerTodos(): Consumible[] {
        return consumibles;
    }

    public obtenerPorId(id: number): Consumible | undefined {

        return consumibles.find(
            consumible => consumible.getIdItem() === id
        );

    }

    public agregar(consumible: Consumible): void {

        if (this.obtenerPorId(consumible.getIdItem())) {
            throw new Error("Error: Ya existe un consumible con ese ID.");
        }

        consumibles.push(consumible);

    }

    public actualizar(id: number, nuevoConsumible: Consumible): void {

        const indice = consumibles.findIndex(
            consumible => consumible.getIdItem() === id
        );

        if (indice === -1) {
            throw new Error("Error: Consumible no encontrado.");
        }

        consumibles[indice] = nuevoConsumible;

    }

    public eliminar(id: number): void {

        const indice = consumibles.findIndex(
            consumible => consumible.getIdItem() === id
        );

        if (indice === -1) {
            throw new Error("Error: Consumible no encontrado.");
        }

        consumibles.splice(indice, 1);

    }

    public buscarPorNombre(nombre: string): Consumible[] {

        return consumibles.filter(
            consumible => consumible.getNombre().toLowerCase().includes(nombre.toLowerCase())
        );

    }

    public obtenerPorTipo(tipo: TipoConsumible): Consumible[] {

        return consumibles.filter(
            consumible => consumible.getTipoConsumible() === tipo
        );

    }

    public obtenerPorPrecioMaximo(precio: number): Consumible[] {

        return consumibles.filter(
            consumible => consumible.getValorCompra() <= precio
        );

    }

}