export interface IPersonaje {
    idPersonaje: number;

    nombre: string;
    nivel: number;
    experiencia: number;

    vidaActual: number;
    vidaMaxima: number;

    manaActual: number;
    manaMaximo: number;

    ataque: number;
    defensa: number;
    velocidad: number;

    oro: number;

    fkIdUsuario: number;
    fkIdClase: number;
}