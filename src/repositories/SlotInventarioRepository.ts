import { SlotInventario } from "../models/SlotInventario";
import { BaseRepository } from "./BaseRepository";
import { ArmaRepository } from "./ArmaRepository";
import { ArmaduraRepository } from "./ArmaduraRepository";
import { ConsumibleRepository } from "./ConsumibleRepository";
import { Item } from "../models/Item";

export class SlotInventarioRepository extends BaseRepository {

    private readonly armaRepository =
        new ArmaRepository();

    private readonly armaduraRepository =
        new ArmaduraRepository();

    private readonly consumibleRepository =
        new ConsumibleRepository();

    public async crear(
        slot: SlotInventario,
        idInventario: number,
        idItem: number
    ): Promise<void> {

        const consulta = `
            INSERT INTO slot_inventario
            (
                id_inventario,
                id_item,
                cantidad,
                equipado
            )
            VALUES
            (
                $1,
                $2,
                $3,
                $4
            );
        `;

        await this.consultar(
            consulta,
            [
                idInventario,
                idItem,
                slot.getCantidad(),
                slot.getEquipado()
            ]
        );

    }


    public async buscarPorInventario(
        idInventario: number
    ): Promise<SlotInventario[]> {

        const consulta = `
            SELECT *
            FROM slot_inventario
            WHERE id_inventario = $1
            ORDER BY id_slot;
        `;

        const filas =
            await this.consultarMuchos(
                consulta,
                [idInventario]
            );

        const slots: SlotInventario[] = [];

        for (const fila of filas) {

            let item: Item | null =
            await this.armaRepository.buscarPorId(
                fila.id_item
            );

            if (!item) {

                item =
                    await this.armaduraRepository.buscarPorId(
                        fila.id_item
                    );

            }

            if (!item) {

                item =
                    await this.consumibleRepository.buscarPorId(
                        fila.id_item
                    );

            }

            if (!item) {
                continue;
            }

            slots.push(

                new SlotInventario(
                    fila.id_slot,
                    item,
                    fila.cantidad,
                    fila.equipado
                )

            );

        }

        return slots;

    }

    public async desequiparTodo(
        idInventario: number,
        tipo: "arma" | "armadura"
    ): Promise<void> {

        const consulta = `
            UPDATE slot_inventario s
            SET equipado = FALSE
            FROM item i
            ${tipo === "arma"
                ? "INNER JOIN arma a ON a.id_item = i.id_item"
                : "INNER JOIN armadura a ON a.id_item = i.id_item"}
            WHERE
                s.id_item = i.id_item
                AND s.id_inventario = $1;
        `;

        await this.consultar(
            consulta,
            [idInventario]
        );

    }

    public async equipar(
        idSlot: number
    ): Promise<void> {

        const consulta = `
            UPDATE slot_inventario
            SET equipado = TRUE
            WHERE id_slot = $1;
        `;

        await this.consultar(
            consulta,
            [idSlot]
        );

    }

    public async actualizar(
        slot: SlotInventario
    ): Promise<void> {

        const consulta = `
            UPDATE slot_inventario
            SET
                cantidad = $1,
                equipado = $2
            WHERE id_slot = $3;
        `;

        await this.consultar(
            consulta,
            [
                slot.getCantidad(),
                slot.getEquipado(),
                slot.getIdSlot()
            ]
        );

    }


    public async actualizarEquipado(
        idSlot: number,
        equipado: boolean
    ): Promise<void> {

        const consulta = `
            UPDATE slot_inventario
            SET equipado = $1
            WHERE id_slot = $2;
        `;


        await this.consultar(
            consulta,
            [
                equipado,
                idSlot
            ]
        );

    }



    public async desequiparArmas(
        idInventario: number
    ): Promise<void> {

        const consulta = `
            UPDATE slot_inventario si

            SET equipado = FALSE

            FROM arma a

            WHERE 
                si.id_item = a.id_item

                AND si.id_inventario = $1;
        `;


        await this.consultar(
            consulta,
            [idInventario]
        );

    }



    public async desequiparArmaduras(
        idInventario: number
    ): Promise<void> {

        const consulta = `
            UPDATE slot_inventario si

            SET equipado = FALSE

            FROM armadura a

            WHERE 
                si.id_item = a.id_item

                AND si.id_inventario = $1;
        `;


        await this.consultar(
            consulta,
            [idInventario]
        );

    }



    public async eliminar(
        idSlot: number
    ): Promise<void> {

        const consulta = `
            DELETE FROM slot_inventario
            WHERE id_slot = $1;
        `;

        await this.consultar(
            consulta,
            [idSlot]
        );

    }

}