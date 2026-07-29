import { ClasePersonaje } from "../models/ClasePersonaje";

export const clasesPersonaje: ClasePersonaje[] = [

    new ClasePersonaje(
        1,
        "Caballero",
        "Guerrero resistente que utiliza armaduras pesadas para soportar grandes cantidades de daño.",
        120,
        15,
        25,
        8,
        0
    ),

    new ClasePersonaje(
        2,
        "Bárbaro",
        "Combatiente salvaje que destaca por su enorme fuerza física y agresividad.",
        110,
        22,
        15,
        10,
        0
    ),

    new ClasePersonaje(
        3,
        "Arquero",
        "Especialista en ataques a distancia, rápido y preciso con el arco.",
        90,
        18,
        12,
        18,
        0
    ),

    new ClasePersonaje(
        4,
        "Mago",
        "Experto en el uso de magia. Aunque físicamente es frágil, posee un gran poder ofensivo.",
        80,
        24,
        10,
        14,
        0
    ),

    new ClasePersonaje(
        5,
        "Asesino",
        "Luchador extremadamente veloz que busca derrotar a sus enemigos antes de que puedan reaccionar.",
        85,
        20,
        10,
        22,
        0
    )

];