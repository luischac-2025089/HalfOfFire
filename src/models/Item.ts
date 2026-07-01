import { RarezaItem } from "../enums/rarezaItem";

export abstract class Item {

    private static ultimoId: number = 0;

    private readonly idItem: number;
    private nombre: string;
    private descripcion: string;
    private rareza: RarezaItem;
    private valorVenta: number;

    constructor(
        nombre: string,
        descripcion: string,
        rareza: RarezaItem,
        valorVenta: number
    ) {
        this.validarNombre(nombre);
        this.validarDescripcion(descripcion);
        this.validarValorVenta(valorVenta);

        this.idItem = ++Item.ultimoId;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.rareza = rareza;
        this.valorVenta = valorVenta;
    }

    public getIdItem(): number {
        return this.idItem;
    }

    public getNombre(): string {
        return this.nombre;
    }

    public getDescripcion(): string {
        return this.descripcion;
    }

    public getRareza(): RarezaItem {
        return this.rareza;
    }

    public getValorVenta(): number {
        return this.valorVenta;
    }

    public setNombre(nombre: string): void {
        this.validarNombre(nombre);
        this.nombre = nombre;
    }

    public setDescripcion(descripcion: string): void {
        this.validarDescripcion(descripcion);
        this.descripcion = descripcion;
    }

    public setValorVenta(valorVenta: number): void {
        this.validarValorVenta(valorVenta);
        this.valorVenta = valorVenta;
    }

    private validarNombre(nombre: string): void {
        if (nombre.trim().length === 0) {
            throw new Error("El nombre del objeto no puede estar vacío.");
        }
    }

    private validarDescripcion(descripcion: string): void {
        if (descripcion.trim().length === 0) {
            throw new Error("La descripción del objeto no puede estar vacía.");
        }
    }

    private validarValorVenta(valorVenta: number): void {
        if (valorVenta < 0) {
            throw new Error("El valor de venta no puede ser negativo.");
        }
    }

    public abstract aplicarEfecto(): void;

}