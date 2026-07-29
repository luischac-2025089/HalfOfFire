import { Enemigo } from "../models/Enemigo";

export const enemigos: Enemigo[] = [

    new Enemigo(
        1,
        "Slime",
        "Una pequeña criatura gelatinosa. Parece inofensiva, pero puede sorprender a los aventureros descuidados.",
        1,
        60,
        8,
        2,
        4,
        10,
        15
    ),

    new Enemigo(
        2,
        "Lobo",
        "Un lobo salvaje rápido y agresivo.",
        2,
        80,
        12,
        4,
        8,
        18,
        25
    ),

    new Enemigo(
        3,
        "Bandido",
        "Un ladrón que ataca a viajeros para robar sus pertenencias.",
        3,
        100,
        15,
        7,
        10,
        30,
        40
    ),

    new Enemigo(
        4,
        "Esqueleto",
        "Los restos de un antiguo guerrero que continúa luchando.",
        4,
        120,
        18,
        10,
        8,
        45,
        60
    ),

    new Enemigo(
        5,
        "Orco",
        "Un enorme guerrero con una fuerza descomunal.",
        5,
        160,
        24,
        12,
        7,
        70,
        90
    ),

    new Enemigo(
        6,
        "Mago Oscuro",
        "Un hechicero que utiliza magia prohibida.",
        6,
        140,
        28,
        10,
        14,
        90,
        120
    ),

    new Enemigo(
        7,
        "Caballero Maldito",
        "Un antiguo caballero corrompido por una maldición.",
        7,
        190,
        30,
        18,
        10,
        120,
        170
    ),

    new Enemigo(
        8,
        "Dragón Joven",
        "Un dragón que apenas comienza su crecimiento, pero ya es extremadamente peligroso.",
        10,
        300,
        45,
        25,
        18,
        250,
        350
    )

];