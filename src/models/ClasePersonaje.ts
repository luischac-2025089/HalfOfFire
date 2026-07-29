export class ClasePersonaje {

    private static readonly VIDA_MINIMA: number = 1;
    private static readonly ESTADISTICA_MINIMA: number = 0;
    private static readonly ORO_MINIMO: number = 0;

    private readonly idClase: number;

    private nombre: string;
    private descripcion: string;

    private vidaBase: number;
    private ataqueBase: number;
    private defensaBase: number;
    private velocidadBase: number;

    private oroInicial: number;

    constructor(
        idClase: number,
        nombre: string,
        descripcion: string,
        vidaBase: number,
        ataqueBase: number,
        defensaBase: number,
        velocidadBase: number,
        oroInicial: number
    ) {

        this.validarNombre(nombre);
        this.validarDescripcion(descripcion);
        this.validarVidaBase(vidaBase);
        this.validarAtaqueBase(ataqueBase);
        this.validarDefensaBase(defensaBase);
        this.validarVelocidadBase(velocidadBase);
        this.validarOroInicial(oroInicial);

        this.idClase = idClase;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.vidaBase = vidaBase;
        this.ataqueBase = ataqueBase;
        this.defensaBase = defensaBase;
        this.velocidadBase = velocidadBase;
        this.oroInicial = oroInicial;

    }

    public getIdClase(): number {
        return this.idClase;
    }

    public getNombre(): string {
        return this.nombre;
    }

    public getDescripcion(): string {
        return this.descripcion;
    }

    public getVidaBase(): number {
        return this.vidaBase;
    }

    public getAtaqueBase(): number {
        return this.ataqueBase;
    }

    public getDefensaBase(): number {
        return this.defensaBase;
    }

    public getVelocidadBase(): number {
        return this.velocidadBase;
    }

    public getOroInicial(): number {
        return this.oroInicial;
    }

    public setNombre(nombre: string): void {
        this.validarNombre(nombre);
        this.nombre = nombre;
    }

    public setDescripcion(descripcion: string): void {
        this.validarDescripcion(descripcion);
        this.descripcion = descripcion;
    }

    public setVidaBase(vidaBase: number): void {
        this.validarVidaBase(vidaBase);
        this.vidaBase = vidaBase;
    }

    public setAtaqueBase(ataqueBase: number): void {
        this.validarAtaqueBase(ataqueBase);
        this.ataqueBase = ataqueBase;
    }

    public setDefensaBase(defensaBase: number): void {
        this.validarDefensaBase(defensaBase);
        this.defensaBase = defensaBase;
    }

    public setVelocidadBase(velocidadBase: number): void {
        this.validarVelocidadBase(velocidadBase);
        this.velocidadBase = velocidadBase;
    }

    public setOroInicial(oroInicial: number): void {
        this.validarOroInicial(oroInicial);
        this.oroInicial = oroInicial;
    }

    private validarNombre(nombre: string): void {
        if (nombre.trim().length === 0) {
            throw new Error("Error: El nombre de la clase no puede estar vacío.");
        }
    }

    private validarDescripcion(descripcion: string): void {
        if (descripcion.trim().length === 0) {
            throw new Error("Error: La descripción no puede estar vacía.");
        }
    }

    private validarVidaBase(vidaBase: number): void {
        if (vidaBase < ClasePersonaje.VIDA_MINIMA) {
            throw new Error("Error: La vida base debe ser mayor que 0.");
        }
    }

    private validarAtaqueBase(ataqueBase: number): void {
        if (ataqueBase < ClasePersonaje.ESTADISTICA_MINIMA) {
            throw new Error("Error: El ataque base no puede ser negativo.");
        }
    }

    private validarDefensaBase(defensaBase: number): void {
        if (defensaBase < ClasePersonaje.ESTADISTICA_MINIMA) {
            throw new Error("Error: La defensa base no puede ser negativa.");
        }
    }

    private validarVelocidadBase(velocidadBase: number): void {
        if (velocidadBase < ClasePersonaje.ESTADISTICA_MINIMA) {
            throw new Error("Error: La velocidad base no puede ser negativa.");
        }
    }

    private validarOroInicial(oroInicial: number): void {
        if (oroInicial < ClasePersonaje.ORO_MINIMO) {
            throw new Error("Error: El oro inicial no puede ser negativo.");
        }
    }

}