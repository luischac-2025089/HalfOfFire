import { Armadura } from "./Armadura";
import { Arma } from "./Arma";
import { SlotInventario } from "./SlotInventario";

export class Inventario {

    private static readonly CAPACIDAD_MINIMA: number = 1;

    private readonly idInventario: number;
    private capacidadMaxima: number;
    private slots: SlotInventario[];

    constructor(
        idInventario: number,
        capacidadMaxima: number
    ) {

        this.validarCapacidadMaxima(capacidadMaxima);

        this.idInventario = idInventario;
        this.capacidadMaxima = capacidadMaxima;
        this.slots = [];

    }

    public getIdInventario(): number {
        return this.idInventario;
    }

    public getCapacidadMaxima(): number {
        return this.capacidadMaxima;
    }

    public getSlots(): SlotInventario[] {
        return this.slots;
    }

    public getArmaEquipada(): Arma | null {

        const slot = this.slots.find(

            slot =>
                slot.getEquipado() &&
                slot.getItem() instanceof Arma

        );

        if (!slot) {
            return null;
        }

        return slot.getItem() as Arma;

    }

    public getArmaduraEquipada(): Armadura | null {

        const slot = this.slots.find(

            slot =>
                slot.getEquipado() &&
                slot.getItem() instanceof Armadura

        );

        if (!slot) {
            return null;
        }

        return slot.getItem() as Armadura;

    }

    public setCapacidadMaxima(
        capacidadMaxima: number
    ): void {

        this.validarCapacidadMaxima(capacidadMaxima);

        this.capacidadMaxima = capacidadMaxima;

    }

    public setSlots(
        slots: SlotInventario[]
    ): void {

        this.slots = slots;

    }

    public equiparArma(
        idItem: number
    ): void {

        this.slots.forEach(slot => {

            if (slot.getItem() instanceof Arma) {
                slot.setEquipado(false);
            }

        });

        const slot =
            this.buscarSlot(idItem);

        if (!slot) {
            throw new Error(
                "El arma no existe en el inventario."
            );
        }

        if (!(slot.getItem() instanceof Arma)) {
            throw new Error(
                "El objeto seleccionado no es un arma."
            );
        }

        slot.setEquipado(true);

    }

    public equiparArmadura(
        idItem: number
    ): void {

        this.slots.forEach(slot => {

            if (slot.getItem() instanceof Armadura) {
                slot.setEquipado(false);
            }

        });

        const slot =
            this.buscarSlot(idItem);

        if (!slot) {
            throw new Error(
                "La armadura no existe en el inventario."
            );
        }

        if (!(slot.getItem() instanceof Armadura)) {
            throw new Error(
                "El objeto seleccionado no es una armadura."
            );
        }

        slot.setEquipado(true);

    }

    public desequiparArma(): void {

        this.slots.forEach(slot => {

            if (slot.getItem() instanceof Arma) {
                slot.setEquipado(false);
            }

        });

    }

    public desequiparArmadura(): void {

        this.slots.forEach(slot => {

            if (slot.getItem() instanceof Armadura) {
                slot.setEquipado(false);
            }

        });

    }

    public agregarSlot(
        slot: SlotInventario
    ): void {

        if (this.inventarioLleno()) {
            throw new Error(
                "Error: El inventario está lleno."
            );
        }

        this.slots.push(slot);

    }

    public buscarSlot(
        idItem: number
    ): SlotInventario | undefined {

        return this.slots.find(

            slot =>
                slot.getItem().getIdItem() === idItem

        );

    }

    public eliminarSlot(
        idItem: number
    ): void {

        const indice = this.slots.findIndex(

            slot =>
                slot.getItem().getIdItem() === idItem

        );

        if (indice === -1) {
            throw new Error(
                "Error: El objeto no existe en el inventario."
            );
        }

        this.slots.splice(indice, 1);

    }

    public cantidadSlotsOcupados(): number {

        return this.slots.length;

    }

    public inventarioLleno(): boolean {

        return (
            this.slots.length >=
            this.capacidadMaxima
        );

    }

    private validarCapacidadMaxima(
        capacidadMaxima: number
    ): void {

        if (
            capacidadMaxima <
            Inventario.CAPACIDAD_MINIMA
        ) {
            throw new Error(
                "Error: La capacidad máxima debe ser mayor o igual a 1."
            );
        }

    }

}