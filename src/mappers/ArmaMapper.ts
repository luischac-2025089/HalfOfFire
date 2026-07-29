import { Arma } from "../models/Arma";

export class ArmaMapper {

    public static toModel(fila: any): Arma {

        return new Arma(
            fila.id_item,
            fila.nombre,
            fila.descripcion,
            fila.valor_compra,
            fila.valor_venta,
            fila.id_tipo_arma,
            fila.ataque
        );

    }

}