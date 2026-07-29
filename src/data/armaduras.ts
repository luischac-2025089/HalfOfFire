import { Armadura } from "../models/Armadura";
import { TipoArmadura } from "../enums/tipoArmadura";

export const armaduras: Armadura[] = [

    // ===== CABALLERO =====

    new Armadura(
        1,
        "Armadura de Cuero",
        "Una armadura básica de cuero utilizada por aprendices.",
        30,
        15,
        TipoArmadura.PECHERA,
        5
    ),

    new Armadura(
        2,
        "Armadura de Acero",
        "Una armadura resistente fabricada con placas de acero.",
        70,
        35,
        TipoArmadura.PECHERA,
        12
    ),

    // ===== BÁRBARO =====

    new Armadura(
        3,
        "Piel de Bestia",
        "Una protección hecha con pieles de animales salvajes.",
        26,
        13,
        TipoArmadura.PECHERA,
        4
    ),

    new Armadura(
        4,
        "Coraza Tribal",
        "Protección reforzada utilizada por los guerreros de la tribu.",
        60,
        30,
        TipoArmadura.PECHERA,
        10
    ),

    // ===== ARQUERO =====

    new Armadura(
        5,
        "Chaleco de Cazador",
        "Ligero y cómodo para moverse con rapidez.",
        24,
        12,
        TipoArmadura.PECHERA,
        3
    ),

    new Armadura(
        6,
        "Armadura Ligera",
        "Diseñada para ofrecer movilidad sin sacrificar demasiada protección.",
        54,
        27,
        TipoArmadura.PECHERA,
        8
    ),

    // ===== MAGO =====

    new Armadura(
        7,
        "Túnica de Aprendiz",
        "Una túnica sencilla usada por quienes inician en la magia.",
        22,
        11,
        TipoArmadura.TUNICA,
        2
    ),

    new Armadura(
        8,
        "Túnica Arcana",
        "Vestimenta encantada que protege a los magos experimentados.",
        58,
        29,
        TipoArmadura.TUNICA,
        7
    ),

    // ===== ASESINO =====

    new Armadura(
        9,
        "Ropaje Oscuro",
        "Ropa ligera que facilita el sigilo y la velocidad.",
        28,
        14,
        TipoArmadura.ROPA,
        3
    ),

    new Armadura(
        10,
        "Traje de Sombras",
        "Equipo utilizado por asesinos expertos para pasar desapercibidos.",
        62,
        31,
        TipoArmadura.ROPA,
        8
    )

];