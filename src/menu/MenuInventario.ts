import { Consola } from "../utils/Consola";

import { InventarioService } from "../services/InventarioService";
import { Personaje } from "../models/Personaje";
import { PersonajeRepository } from "../repositories/PersonajeRepository";
import { ArmaRepository } from "../repositories/ArmaRepository";
import { ArmaduraRepository } from "../repositories/ArmaduraRepository";
import { ConsumibleRepository } from "../repositories/ConsumibleRepository";
import { SlotInventarioRepository } from "../repositories/SlotInventarioRepository";
import { SlotInventario } from "../models/SlotInventario";
import { Item } from "../models/Item";
import { Arma } from "../models/Arma";
import { Armadura } from "../models/Armadura";
import { Consumible } from "../models/Consumible";

export class MenuInventario {

    private readonly armaRepository =
        new ArmaRepository();

    private readonly armaduraRepository =
        new ArmaduraRepository();

    private readonly consumibleRepository =
        new ConsumibleRepository();

    private readonly slotRepository =
        new SlotInventarioRepository();

    private readonly personajeRepository =
        new PersonajeRepository();

    private personaje: Personaje | null = null;

    private readonly inventarioService =
        new InventarioService();

    private async seleccionarPersonaje(): Promise<boolean> {

        console.clear();

        const personajes =
            await this.personajeRepository.listar();

        if (personajes.length === 0) {

            console.log(
                "No existen personajes registrados."
            );

            return false;

        }

        console.log("====== PERSONAJES ======");

        personajes.forEach(personaje => {

            console.log(
                `${personaje.getIdPersonaje()} - ${personaje.getNombre()}`
            );

        });

        const id = Number(

            await Consola.leer(
                "\nIngrese el ID del personaje: "
            )

        );

        const personaje =
            await this.personajeRepository.buscarPorId(id);

        if (!personaje) {

            console.log(
                "Personaje no encontrado."
            );

            return false;

        }

        this.personaje = personaje;

        return true;

    }

    public async iniciar(): Promise<void> {

        let opcion = "";

        if (
            !(await this.seleccionarPersonaje())
        ) {
            return;
        }

        do {

            console.clear();

            console.log("==============================");
            console.log("      INVENTARIO");
            console.log("==============================");
            console.log("1. Ver inventario");
            console.log("2. Agregar objeto");
            console.log("3. Equipar arma");
            console.log("4. Equipar armadura");
            console.log("5. Usar consumible");
            console.log("6. Eliminar objeto");
            console.log("0. Regresar");
            console.log("==============================");

            opcion = await Consola.leer(
                "Seleccione una opción: "
            );

            switch (opcion) {

                case "1":
                    await this.verInventario();
                    break;

                case "2":
                    await this.agregarObjeto();
                    break;

                case "3":
                    await this.equiparArma();
                    break;

                case "4":
                    await this.equiparArmadura();
                    break;

                case "5":
                    await this.usarConsumible();
                    break;

                case "6":
                    await this.eliminarObjeto();
                    break;

                case "0":
                    break;

                default:
                    console.log("Opción inválida.");

            }

            if (opcion !== "0") {

                await Consola.leer(
                    "\nPresione ENTER para continuar..."
                );

            }

        } while (opcion !== "0");

    }

    private async verInventario(): Promise<void> {

        if (!this.personaje) {
            return;
        }

        const inventario =
            this.personaje.getInventario();

        console.clear();

        console.log("==============================");
        console.log("      INVENTARIO");
        console.log("==============================");

        console.log(
            `Personaje: ${this.personaje.getNombre()}`
        );

        console.log(
            `Espacios: ${inventario.cantidadSlotsOcupados()}/${inventario.getCapacidadMaxima()}`
        );

        console.log("------------------------------");

        if (
            inventario.getSlots().length === 0
        ) {

            console.log(
                "El inventario está vacío."
            );

            return;

        }

        inventario.getSlots().forEach(slot => {

            console.log(
                `ID: ${slot.getItem().getIdItem()}`
            );

            console.log(
                `Objeto: ${slot.getItem().getNombre()}`
            );

            console.log(
                `Cantidad: ${slot.getCantidad()}`
            );

            console.log(
                `Equipado: ${slot.getEquipado() ? "Sí" : "No"}`
            );

            console.log("------------------------------");

        });

    }

    private async agregarObjeto(): Promise<void> {

        if (!this.personaje) {
            return;
        }

        console.clear();

        console.log("========== OBJETOS ==========");

        const armas =
            await this.armaRepository.listar();

        const armaduras =
            await this.armaduraRepository.listar();

        const consumibles =
            await this.consumibleRepository.listar();

        armas.forEach(arma => {

            console.log(
                `${arma.getIdItem()} - ${arma.getNombre()} (Arma)`
            );

        });

        armaduras.forEach(armadura => {

            console.log(
                `${armadura.getIdItem()} - ${armadura.getNombre()} (Armadura)`
            );

        });

        consumibles.forEach(consumible => {

            console.log(
                `${consumible.getIdItem()} - ${consumible.getNombre()} (Consumible)`
            );

        });

        const id = Number(
            await Consola.leer(
                "\nIngrese el ID del objeto: "
            )
        );

        const cantidad = Number(
            await Consola.leer(
                "Cantidad: "
            )
        );

        let item: Item | undefined;

        item = armas.find(
            arma => arma.getIdItem() === id
        );

        if (!item) {

            item = armaduras.find(
                armadura => armadura.getIdItem() === id
            );

        }

        if (!item) {

            item = consumibles.find(
                consumible => consumible.getIdItem() === id
            );

        }

        if (!item) {

            console.log(
                "No existe un objeto con ese ID."
            );

            return;

        }

        await this.inventarioService.agregarItem(
            this.personaje.getInventario(),
            item,
            cantidad
        );

        console.log(
            "\nObjeto agregado correctamente."
        );

    }

    private async equiparArma(): Promise<void> {

        if (!this.personaje) {
            return;
        }

        const inventario =
            this.personaje.getInventario();

        const armas = inventario
            .getSlots()
            .filter(
                slot => slot.getItem() instanceof Arma
            );

        if (armas.length === 0) {

            console.log(
                "No tienes armas en el inventario."
            );

            return;

        }

        console.clear();

        console.log("======= ARMAS =======");

        armas.forEach(slot => {

            const arma = slot.getItem() as Arma;

            console.log(
                `${arma.getIdItem()} - ${arma.getNombre()}`
            );

        });

        const id = Number(
            await Consola.leer(
                "\nID del arma: "
            )
        );

        const slot =
            inventario.buscarSlot(id);

        if (
            !slot ||
            !(slot.getItem() instanceof Arma)
        ) {

            console.log(
                "Arma no encontrada."
            );

            return;

        }

        await this.inventarioService.equiparArma(
            inventario,
            slot.getItem() as Arma
        );

        console.log(
            "\nArma equipada correctamente."
        );

    }

    private async equiparArmadura(): Promise<void> {

        if (!this.personaje) {
            return;
        }

        const inventario =
            this.personaje.getInventario();

        const armaduras = inventario
            .getSlots()
            .filter(
                slot => slot.getItem() instanceof Armadura
            );

        if (armaduras.length === 0) {

            console.log(
                "No tienes armaduras en el inventario."
            );

            return;

        }

        console.clear();

        console.log("===== ARMADURAS =====");

        armaduras.forEach(slot => {

            const armadura =
                slot.getItem() as Armadura;

            console.log(
                `${armadura.getIdItem()} - ${armadura.getNombre()}`
            );

        });

        const id = Number(
            await Consola.leer(
                "\nID de la armadura: "
            )
        );

        const slot =
            inventario.buscarSlot(id);

        if (
            !slot ||
            !(slot.getItem() instanceof Armadura)
        ) {

            console.log(
                "Armadura no encontrada."
            );

            return;

        }

        await this.inventarioService.equiparArmadura(
            inventario,
            slot.getItem() as Armadura
        );

        console.log(
            "\nArmadura equipada correctamente."
        );

    }

    private async usarConsumible(): Promise<void> {

        if (!this.personaje) {
            return;
        }

        const inventario =
            this.personaje.getInventario();

        const consumibles = inventario
            .getSlots()
            .filter(
                slot =>
                    slot.getItem() instanceof Consumible
            );

        if (consumibles.length === 0) {

            console.log(
                "No tienes consumibles."
            );

            return;

        }

        console.log("\n===== CONSUMIBLES =====");

        consumibles.forEach(slot => {

            console.log(
                `${slot.getItem().getIdItem()} - ${slot.getItem().getNombre()} (x${slot.getCantidad()})`
            );

        });

        const id = Number(

            await Consola.leer(
                "\nIngrese el ID del consumible: "
            )

        );

        const slot =
            inventario.buscarSlot(id);

        if (!slot) {

            console.log(
                "Consumible no encontrado."
            );

            return;

        }

        if (!(slot.getItem() instanceof Consumible)) {

            console.log(
                "Ese objeto no es un consumible."
            );

            return;

        }

        const consumible =
            slot.getItem() as Consumible;

        consumible.usar(
            this.personaje
        );

        console.log(
            `${consumible.getNombre()} utilizado correctamente.`
        );

        if (slot.getCantidad() > 1) {

            slot.setCantidad(
                slot.getCantidad() - 1
            );

            await this.slotRepository.actualizar(
                slot
            );

        } else {

            inventario.eliminarSlot(
                consumible.getIdItem()!
            );

            await this.slotRepository.eliminar(
                slot.getIdSlot()
            );

        }

        await this.personajeRepository.actualizar(
            this.personaje
        );

    }

    private async eliminarObjeto(): Promise<void> {

    }

}