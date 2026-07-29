import { Arma } from "../models/Arma";
import { TipoArma } from "../enums/tipoArma";

export const armas: Arma[] = [

    // ===== CABALLERO =====

    new Arma(
        1,
        "Espada de Madera",
        "Una espada sencilla utilizada por aprendices.",
        20,
        10,
        TipoArma.ESPADA,
        5
    ),

    new Arma(
        2,
        "Espada de Hierro",
        "Una espada resistente forjada por herreros experimentados.",
        50,
        25,
        TipoArma.ESPADA,
        10
    ),

    // ===== BÁRBARO =====

    new Arma(
        3,
        "Hacha Rústica",
        "Un hacha pesada hecha para romper defensas.",
        30,
        15,
        TipoArma.HACHA,
        7
    ),

    new Arma(
        4,
        "Gran Hacha",
        "Un arma enorme capaz de causar un gran daño.",
        70,
        35,
        TipoArma.HACHA,
        14
    ),

    // ===== ARQUERO =====

    new Arma(
        5,
        "Arco Corto",
        "Arco ligero ideal para principiantes.",
        30,
        15,
        TipoArma.ARCO,
        6
    ),

    new Arma(
        6,
        "Arco Reforzado",
        "Arco con mayor potencia y precisión.",
        60,
        30,
        TipoArma.ARCO,
        12
    ),

    // ===== MAGO =====

    new Arma(
        7,
        "Bastón de Roble",
        "Canaliza pequeñas cantidades de energía mágica.",
        36,
        18,
        TipoArma.BASTON,
        8
    ),

    new Arma(
        8,
        "Bastón Arcano",
        "Un bastón utilizado por magos experimentados.",
        80,
        40,
        TipoArma.BASTON,
        15
    ),

    // ===== ASESINO =====

    new Arma(
        9,
        "Daga Oxidada",
        "Una daga vieja, pero rápida de utilizar.",
        28,
        14,
        TipoArma.DAGA,
        6
    ),

    new Arma(
        10,
        "Dagas Gemelas",
        "Dos dagas ligeras para ataques rápidos.",
        64,
        32,
        TipoArma.DAGA,
        13
    )

];