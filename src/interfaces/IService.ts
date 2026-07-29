export interface IService<T> {

    obtenerTodos(): T[];

    obtenerPorId(id: number): T | undefined;

    agregar(elemento: T): void;

    actualizar(id: number, elemento: T): void;

    eliminar(id: number): void;

}