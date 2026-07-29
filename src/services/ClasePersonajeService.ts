import { IService } from "../interfaces/IService";
import { ClasePersonaje } from "../models/ClasePersonaje";
import { clasesPersonaje } from "../data/clasePersonaje";

export class ClasePersonajeService implements IService<ClasePersonaje> {

    public obtenerTodos(): ClasePersonaje[] {
        return clasesPersonaje;
    }

    public obtenerPorId(id: number): ClasePersonaje | undefined {
        return clasesPersonaje.find(
            clase => clase.getIdClase() === id
        );
    }

    public agregar(clase: ClasePersonaje): void {

        const existente = this.obtenerPorId(clase.getIdClase());

        if (existente) {
            throw new Error("Error: Ya existe una clase con ese ID.");
        }

        clasesPersonaje.push(clase);

    }

    public actualizar(id: number, nuevaClase: ClasePersonaje): void {

        const indice = clasesPersonaje.findIndex(
            clase => clase.getIdClase() === id
        );

        if (indice === -1) {
            throw new Error("Error: Clase de personaje no encontrada.");
        }

        clasesPersonaje[indice] = nuevaClase;

    }

    public eliminar(id: number): void {

        const indice = clasesPersonaje.findIndex(
            clase => clase.getIdClase() === id
        );

        if (indice === -1) {
            throw new Error("Error: Clase de personaje no encontrada.");
        }

        clasesPersonaje.splice(indice, 1);

    }

}