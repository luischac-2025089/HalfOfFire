import { IService } from "../interfaces/IService";
import { enemigos } from "../data/enemigos";
import { Enemigo } from "../models/Enemigo";

export class EnemigoService implements IService<Enemigo> {

    public obtenerTodos(): Enemigo[] {
        return enemigos;
    }

    public obtenerPorId(id: number): Enemigo | undefined {

        return enemigos.find(
            enemigo => enemigo.getIdEnemigo() === id
        );

    }

    public agregar(enemigo: Enemigo): void {

        if (this.obtenerPorId(enemigo.getIdEnemigo())) {
            throw new Error("Error: Ya existe un enemigo con ese ID.");
        }

        enemigos.push(enemigo);

    }

    public actualizar(id: number, nuevoEnemigo: Enemigo): void {

        const indice = enemigos.findIndex(
            enemigo => enemigo.getIdEnemigo() === id
        );

        if (indice === -1) {
            throw new Error("Error: Enemigo no encontrado.");
        }

        enemigos[indice] = nuevoEnemigo;

    }

    public eliminar(id: number): void {

        const indice = enemigos.findIndex(
            enemigo => enemigo.getIdEnemigo() === id
        );

        if (indice === -1) {
            throw new Error("Error: Enemigo no encontrado.");
        }

        enemigos.splice(indice, 1);

    }

    public buscarPorNombre(nombre: string): Enemigo[] {

        return enemigos.filter(
            enemigo => enemigo.getNombre().toLowerCase().includes(nombre.toLowerCase())
        );

    }

    public obtenerPorNivel(nivel: number): Enemigo[] {

        return enemigos.filter(
            enemigo => enemigo.getNivel() === nivel
        );

    }

    public obtenerHastaNivel(nivel: number): Enemigo[] {

        return enemigos.filter(
            enemigo => enemigo.getNivel() <= nivel
        );

    }

}