import { Consumible } from "../models/Consumible";
import { TipoConsumible } from "../enums/tipoConsumible";

export const consumibles: Consumible[] = [

    new Consumible(
        1,
        "Poción Pequeña",
        "Recupera 25 puntos de vida.",
        20,
        10,
        TipoConsumible.CURACION,
        25
    ),

    new Consumible(
        2,
        "Poción Grande",
        "Recupera 60 puntos de vida.",
        50,
        25,
        TipoConsumible.CURACION,
        60
    ),

    new Consumible(
        3,
        "Pan",
        "Recupera 10 puntos de vida.",
        10,
        5,
        TipoConsumible.COMIDA,
        10
    ),

    new Consumible(
        4,
        "Carne Asada",
        "Recupera 35 puntos de vida.",
        30,
        15,
        TipoConsumible.COMIDA,
        35
    ),

    new Consumible(
        5,
        "Agua",
        "Recupera 8 puntos de vida.",
        8,
        4,
        TipoConsumible.BEBIDA,
        8
    ),

    new Consumible(
        6,
        "Antídoto",
        "Elimina el estado de envenenamiento.",
        25,
        12,
        TipoConsumible.ANTIDOTO,
        0
    ),

    new Consumible(
        7,
        "Antiparálisis",
        "Elimina el estado de parálisis.",
        25,
        12,
        TipoConsumible.ANTIPARALISIS,
        0
    ),

    new Consumible(
        8,
        "Antimareos",
        "Elimina el estado de mareo.",
        25,
        12,
        TipoConsumible.ANTIMAREOS,
        0
    )

];