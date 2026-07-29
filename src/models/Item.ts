export abstract class Item {

    private static readonly VALOR_MINIMO: number = 0;

    private idItem: number | null;

    private nombre: string;
    private descripcion: string;

    private valorCompra: number;
    private valorVenta: number;

    constructor(
        idItem: number | null,
        nombre: string,
        descripcion: string,
        valorCompra: number,
        valorVenta: number
    ){

        this.validarNombre(nombre);
        this.validarDescripcion(descripcion);
        this.validarValor(valorCompra);
        this.validarValor(valorVenta);

        this.idItem = idItem;

        this.nombre = nombre;
        this.descripcion = descripcion;

        this.valorCompra = valorCompra;
        this.valorVenta = valorVenta;

    }

    public getIdItem(): number | null {
        return this.idItem;
    }

    public getNombre(): string {
        return this.nombre;
    }

    public getDescripcion(): string {
        return this.descripcion;
    }

    public getValorCompra(): number {
        return this.valorCompra;
    }

    public getValorVenta(): number {
        return this.valorVenta;
    }

    public setIdItem(idItem: number): void {
        this.idItem = idItem;
    }

    public setNombre(nombre: string): void {
        this.validarNombre(nombre);
        this.nombre = nombre;
    }

    public setDescripcion(descripcion: string): void {
        this.validarDescripcion(descripcion);
        this.descripcion = descripcion;
    }

    public setValorCompra(valorCompra: number): void {
        this.validarValor(valorCompra);
        this.valorCompra = valorCompra;
    }

    public setValorVenta(valorVenta: number): void {
        this.validarValor(valorVenta);
        this.valorVenta = valorVenta;
    }

    private validarNombre(nombre: string): void {
        if (nombre.trim().length === 0) {
            throw new Error("Error: El nombre no puede estar vacío.");
        }
    }

    private validarDescripcion(descripcion: string): void {
        if (descripcion.trim().length === 0) {
            throw new Error("Error: La descripción no puede estar vacía.");
        }
    }

    private validarValor(valor: number): void {
        if (valor < Item.VALOR_MINIMO) {
            throw new Error("Error: El valor no puede ser negativo.");
        }
    }

}