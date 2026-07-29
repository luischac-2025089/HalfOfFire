export class Enemigo {

    private static readonly NIVEL_MINIMO: number = 1;
    private static readonly VIDA_MINIMA: number = 1;
    private static readonly ESTADISTICA_MINIMA: number = 0;

    private readonly idEnemigo: number;

    private nombre: string;
    private descripcion: string;

    private nivel: number;

    private vidaMaxima: number;
    private vidaActual: number;

    private ataque: number;
    private defensa: number;
    private velocidad: number;

    private oroOtorgado: number;
    private experienciaOtorgada: number;

    constructor(
        idEnemigo: number,
        nombre: string,
        descripcion: string,
        nivel: number,
        vidaMaxima: number,
        ataque: number,
        defensa: number,
        velocidad: number,
        oroOtorgado: number,
        experienciaOtorgada: number
    ) {

        this.validarNombre(nombre);
        this.validarDescripcion(descripcion);
        this.validarNivel(nivel);
        this.validarVidaMaxima(vidaMaxima);
        this.validarAtaque(ataque);
        this.validarDefensa(defensa);
        this.validarVelocidad(velocidad);
        this.validarOroOtorgado(oroOtorgado);
        this.validarExperienciaOtorgada(experienciaOtorgada);

        this.idEnemigo = idEnemigo;

        this.nombre = nombre;
        this.descripcion = descripcion;

        this.nivel = nivel;

        this.vidaMaxima = vidaMaxima;
        this.vidaActual = vidaMaxima;

        this.ataque = ataque;
        this.defensa = defensa;
        this.velocidad = velocidad;

        this.oroOtorgado = oroOtorgado;
        this.experienciaOtorgada = experienciaOtorgada;

    }

    public getIdEnemigo(): number {
        return this.idEnemigo;
    }

    public getNombre(): string {
        return this.nombre;
    }

    public getDescripcion(): string {
        return this.descripcion;
    }

    public getNivel(): number {
        return this.nivel;
    }

    public getVidaMaxima(): number {
        return this.vidaMaxima;
    }

    public getVidaActual(): number {
        return this.vidaActual;
    }

    public getAtaque(): number {
        return this.ataque;
    }

    public getDefensa(): number {
        return this.defensa;
    }

    public getVelocidad(): number {
        return this.velocidad;
    }

    public getOroOtorgado(): number {
        return this.oroOtorgado;
    }

    public getExperienciaOtorgada(): number {
        return this.experienciaOtorgada;
    }

    public setNombre(nombre: string): void {
        this.validarNombre(nombre);
        this.nombre = nombre;
    }

    public setDescripcion(descripcion: string): void {
        this.validarDescripcion(descripcion);
        this.descripcion = descripcion;
    }

    public setNivel(nivel: number): void {
        this.validarNivel(nivel);
        this.nivel = nivel;
    }

    public setVidaMaxima(vidaMaxima: number): void {
        this.validarVidaMaxima(vidaMaxima);
        this.vidaMaxima = vidaMaxima;

        if (this.vidaActual > this.vidaMaxima) {
            this.vidaActual = this.vidaMaxima;
        }
    }

    public setVidaActual(vidaActual: number): void {
        this.validarVidaActual(vidaActual);
        this.vidaActual = vidaActual;
    }

    public setAtaque(ataque: number): void {
        this.validarAtaque(ataque);
        this.ataque = ataque;
    }

    public setDefensa(defensa: number): void {
        this.validarDefensa(defensa);
        this.defensa = defensa;
    }

    public setVelocidad(velocidad: number): void {
        this.validarVelocidad(velocidad);
        this.velocidad = velocidad;
    }

    public setOroOtorgado(oroOtorgado: number): void {
        this.validarOroOtorgado(oroOtorgado);
        this.oroOtorgado = oroOtorgado;
    }

    public setExperienciaOtorgada(experienciaOtorgada: number): void {
        this.validarExperienciaOtorgada(experienciaOtorgada);
        this.experienciaOtorgada = experienciaOtorgada;
    }

    private validarNombre(nombre: string): void {
        if (nombre.trim().length === 0) {
            throw new Error("Error: El nombre del enemigo no puede estar vacío.");
        }
    }

    public recibirDanio(cantidad: number): void {

    this.vidaActual -= cantidad;

        if (this.vidaActual < 0) {
            this.vidaActual = 0;
        }

    }

    public curar(cantidad: number): void {

    this.vidaActual += cantidad;

        if (this.vidaActual > this.vidaMaxima) {
            this.vidaActual = this.vidaMaxima;
        }

    }

    public estaVivo(): boolean {

        return this.vidaActual > 0;

    }

    private validarDescripcion(descripcion: string): void {
        if (descripcion.trim().length === 0) {
            throw new Error("Error: La descripción no puede estar vacía.");
        }
    }

    private validarNivel(nivel: number): void {
        if (nivel < Enemigo.NIVEL_MINIMO) {
            throw new Error("Error: El nivel debe ser mayor o igual a 1.");
        }
    }

    private validarVidaMaxima(vidaMaxima: number): void {
        if (vidaMaxima < Enemigo.VIDA_MINIMA) {
            throw new Error("Error: La vida máxima debe ser mayor que 0.");
        }
    }

    private validarVidaActual(vidaActual: number): void {
        if (vidaActual < 0 || vidaActual > this.vidaMaxima) {
            throw new Error("Error: La vida actual debe estar entre 0 y la vida máxima.");
        }
    }

    private validarAtaque(ataque: number): void {
        if (ataque < Enemigo.ESTADISTICA_MINIMA) {
            throw new Error("Error: El ataque no puede ser negativo.");
        }
    }

    private validarDefensa(defensa: number): void {
        if (defensa < Enemigo.ESTADISTICA_MINIMA) {
            throw new Error("Error: La defensa no puede ser negativa.");
        }
    }

    private validarVelocidad(velocidad: number): void {
        if (velocidad < Enemigo.ESTADISTICA_MINIMA) {
            throw new Error("Error: La velocidad no puede ser negativa.");
        }
    }

    private validarOroOtorgado(oroOtorgado: number): void {
        if (oroOtorgado < Enemigo.ESTADISTICA_MINIMA) {
            throw new Error("Error: El oro otorgado no puede ser negativo.");
        }
    }

    private validarExperienciaOtorgada(experienciaOtorgada: number): void {
        if (experienciaOtorgada < Enemigo.ESTADISTICA_MINIMA) {
            throw new Error("Error: La experiencia otorgada no puede ser negativa.");
        }
    }

}