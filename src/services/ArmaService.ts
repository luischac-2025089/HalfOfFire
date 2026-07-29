import { IService } from "../interfaces/IService";
import { armas } from "../data/armas";
import { TipoArma } from "../enums/tipoArma";
import { Arma } from "../models/Arma";

export class ArmaService implements IService<Arma> {

    public obtenerTodos(): Arma[] {
        return armas;
    }

    public obtenerPorId(id: number): Arma | undefined {
        return armas.find(
            arma => arma.getIdItem() === id
        );
    }

    public agregar(arma: Arma): void {

        const existente = this.obtenerPorId(arma.getIdItem());

        if (existente) {
            throw new Error("Error: Ya existe un arma con ese ID.");
        }

        armas.push(arma);

    }

    public actualizar(id: number, nuevaArma: Arma): void {

        const indice = armas.findIndex(
            arma => arma.getIdItem() === id
        );

        if (indice === -1) {
            throw new Error("Error: Arma no encontrada.");
        }

        armas[indice] = nuevaArma;

    }

    public eliminar(id: number): void {

        const indice = armas.findIndex(
            arma => arma.getIdItem() === id
        );

        if (indice === -1) {
            throw new Error("Error: Arma no encontrada.");
        }

        armas.splice(indice, 1);

    }

    // ===== MÉTODOS EXTRA =====

    public buscarPorNombre(nombre: string): Arma[] {

        return armas.filter(
            arma => arma.getNombre().toLowerCase().includes(nombre.toLowerCase())
        );

    }

    public obtenerPorTipo(tipo: TipoArma): Arma[] {

        return armas.filter(
            arma => arma.getTipoArma() === tipo
        );

    }

    public obtenerPorPrecioMaximo(precio: number): Arma[] {

        return armas.filter(
            arma => arma.getValorCompra() <= precio
        );

    }

}