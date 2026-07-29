import { IService } from "../interfaces/IService";
import { armaduras } from "../data/armaduras";
import { Armadura } from "../models/Armadura";
import { TipoArmadura } from "../enums/tipoArmadura";

export class ArmaduraService implements IService<Armadura> {

    public obtenerTodos(): Armadura[] {
        return armaduras;
    }

    public obtenerPorId(id: number): Armadura | undefined {
        return armaduras.find(
            armadura => armadura.getIdItem() === id
        );
    }

    public agregar(armadura: Armadura): void {

        if (this.obtenerPorId(armadura.getIdItem())) {
            throw new Error("Error: Ya existe una armadura con ese ID.");
        }

        armaduras.push(armadura);

    }

    public actualizar(id: number, nuevaArmadura: Armadura): void {

        const indice = armaduras.findIndex(
            armadura => armadura.getIdItem() === id
        );

        if (indice === -1) {
            throw new Error("Error: Armadura no encontrada.");
        }

        armaduras[indice] = nuevaArmadura;

    }

    public eliminar(id: number): void {

        const indice = armaduras.findIndex(
            armadura => armadura.getIdItem() === id
        );

        if (indice === -1) {
            throw new Error("Error: Armadura no encontrada.");
        }

        armaduras.splice(indice, 1);

    }

    public buscarPorNombre(nombre: string): Armadura[] {

        return armaduras.filter(
            armadura => armadura.getNombre().toLowerCase().includes(nombre.toLowerCase())
        );

    }

    public obtenerPorTipo(tipo: TipoArmadura): Armadura[] {

        return armaduras.filter(
            armadura => armadura.getTipoArmadura() === tipo
        );

    }

    public obtenerPorPrecioMaximo(precio: number): Armadura[] {

        return armaduras.filter(
            armadura => armadura.getValorCompra() <= precio
        );

    }

}