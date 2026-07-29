import { Enemigo } from "../models/Enemigo";
import { Personaje } from "../models/Personaje";

export class CombateService {

    public iniciarCombate(
        personaje: Personaje,
        enemigo: Enemigo
    ): void {

        console.log("--------------------------------");
        console.log("¡Comienza el combate!");
        console.log(`${personaje.getNombre()} vs ${enemigo.getNombre()}`);
        console.log("--------------------------------");

        let turnoPersonaje =
            this.personajeAtacaPrimero(
                personaje,
                enemigo
            );

        while (

            personaje.estaVivo() &&
            enemigo.estaVivo()

        ) {

            if (turnoPersonaje) {

                const danio =
                    this.atacar(
                        personaje,
                        enemigo
                    );

                console.log(
                    `${personaje.getNombre()} causa ${danio} de daño.`
                );

                console.log(
                    `${enemigo.getNombre()} tiene ${enemigo.getVidaActual()} de vida.`
                );

            } else {

                const danio =
                    this.enemigoAtaca(
                        enemigo,
                        personaje
                    );

                console.log(
                    `${enemigo.getNombre()} causa ${danio} de daño.`
                );

                console.log(
                    `${personaje.getNombre()} tiene ${personaje.getVidaActual()} de vida.`
                );

            }

            turnoPersonaje = !turnoPersonaje;

        }

        console.log("--------------------------------");

        if (

            this.comprobarVictoria(
                enemigo
            )

        ) {

            console.log(
                `${personaje.getNombre()} ha ganado el combate.`
            );

            this.otorgarRecompensas(
                personaje,
                enemigo
            );

            console.log(
                `+${enemigo.getExperienciaOtorgada()} EXP`
            );

            console.log(
                `+${enemigo.getOroOtorgado()} Oro`
            );

        } else {

            console.log(
                `${personaje.getNombre()} ha sido derrotado.`
            );

        }

        this.restaurarVida(
            personaje,
            enemigo
        );

    }

    public atacar(
        personaje: Personaje,
        enemigo: Enemigo
    ): number {

        const danio = this.calcularDanio(
            personaje.getAtaqueTotal(),
            enemigo.getDefensa()
        );

        enemigo.recibirDanio(danio);

        return danio;

    }

    public enemigoAtaca(
        enemigo: Enemigo,
        personaje: Personaje
    ): number {

        const danio = this.calcularDanio(
            enemigo.getAtaque(),
            personaje.getDefensaTotal()
        );

        personaje.recibirDanio(danio);

        return danio;

    }

    private calcularDanio(
        ataque: number,
        defensa: number
    ): number {

        return Math.max(
            1,
            ataque - defensa
        );

    }

    public personajeAtacaPrimero(
        personaje: Personaje,
        enemigo: Enemigo
    ): boolean {

        return (
            personaje.getVelocidadTotal() >=
            enemigo.getVelocidad()
        );

    }

    public comprobarVictoria(
        enemigo: Enemigo
    ): boolean {

        return !enemigo.estaVivo();

    }

    public comprobarDerrota(
        personaje: Personaje
    ): boolean {

        return !personaje.estaVivo();

    }

    public otorgarRecompensas(
        personaje: Personaje,
        enemigo: Enemigo
    ): void {

        personaje.ganarExperiencia(
            enemigo.getExperienciaOtorgada()
        );

        personaje.ganarOro(
            enemigo.getOroOtorgado()
        );

    }

    public restaurarVida(
        personaje: Personaje,
        enemigo: Enemigo
    ): void {

        personaje.curar(
            personaje.getVidaMaxima()
        );

        enemigo.curar(
            enemigo.getVidaMaxima()
        );

    }

}