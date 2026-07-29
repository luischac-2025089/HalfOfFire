import { ClasePersonaje } from "../models/ClasePersonaje";

export class ClasePersonajeMapper {

    public static toModel(fila: any): ClasePersonaje {

        return new ClasePersonaje(
            fila.id_clase,
            fila.nombre,
            fila.descripcion,
            fila.vida_base,
            fila.ataque_base,
            fila.defensa_base,
            fila.velocidad_base,
            fila.oro_inicial
        );

    }

}