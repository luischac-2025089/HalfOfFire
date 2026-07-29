import { Inventario } from "../models/Inventario";
import { Arma } from "../models/Arma";
import { Armadura } from "../models/Armadura";
import { Item } from "../models/Item";
import { SlotInventario } from "../models/SlotInventario";

import { SlotInventarioRepository } from "../repositories/SlotInventarioRepository";

export class InventarioService {

    private readonly slotRepository =
        new SlotInventarioRepository();

    public async agregarItem(
        inventario: Inventario,
        item: Item,
        cantidad: number = 1
    ): Promise<void> {

        const existente =
            inventario.buscarSlot(item.getIdItem()!);

        if (existente) {

            existente.setCantidad(
                existente.getCantidad() + cantidad
            );

            await this.slotRepository.actualizar(
                existente
            );

            return;

        }

        const slot = new SlotInventario(
            0,
            item,
            cantidad,
            false
        );

        inventario.agregarSlot(slot);

        await this.slotRepository.crear(
            slot,
            inventario.getIdInventario(),
            item.getIdItem()!
        );

    }

    public async equiparArma(
        inventario: Inventario,
        arma: Arma
    ): Promise<void> {

        inventario.equiparArma(
            arma.getIdItem()!
        );

        await this.slotRepository.desequiparTodo(
            inventario.getIdInventario(),
            "arma"
        );

        const slot =
            inventario.buscarSlot(
                arma.getIdItem()!
            );

        if (!slot) {
            throw new Error(
                "El arma no existe en el inventario."
            );
        }

        await this.slotRepository.equipar(
            slot.getIdSlot()
        );

    }

    public async equiparArmadura(
        inventario: Inventario,
        armadura: Armadura
    ): Promise<void> {

        inventario.equiparArmadura(
            armadura.getIdItem()!
        );

        await this.slotRepository.desequiparTodo(
            inventario.getIdInventario(),
            "armadura"
        );

        const slot =
            inventario.buscarSlot(
                armadura.getIdItem()!
            );

        if (!slot) {
            throw new Error(
                "La armadura no existe en el inventario."
            );
        }

        await this.slotRepository.equipar(
            slot.getIdSlot()
        );

    }

    public async eliminarItem(
        inventario: Inventario,
        idItem: number
    ): Promise<void> {

        const slot =
            inventario.buscarSlot(idItem);

        if (!slot) {
            throw new Error(
                "El objeto no existe."
            );
        }

        inventario.eliminarSlot(idItem);

        await this.slotRepository.eliminar(
            slot.getIdSlot()
        );

    }

    public mostrarInventario(
        inventario: Inventario
    ): void {

        console.log("\n========== INVENTARIO ==========");

        if (
            inventario.getSlots().length === 0
        ) {

            console.log("Inventario vacío.");
            return;

        }

        inventario.getSlots().forEach(slot => {

            console.log(
                `${slot.getItem().getNombre()} x${slot.getCantidad()}`
            );

        });

    }

}