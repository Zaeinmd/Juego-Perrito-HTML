export class InputHandler {
    constructor() {
        this.game = this.game; // 
        this.keys = []; // Lista de teclas presionadas actualmente

        // Evento: Detecta cuando una tecla es presionada
        window.addEventListener('keydown', e => {
            if (( e.key === 'ArrowDown' ||
                  e.key === 'ArrowUp' ||
                  e.key === 'ArrowLeft' ||
                  e.key === 'ArrowRight' ||
                  e.key === 'Enter' 
                ) && this.keys.indexOf(e.key) === -1) { 
                // Agrega la tecla a la lista si no está repetida
                this.keys.push(e.key);
            } else if (e.key === 'd') {
                // Activa o desactiva el modo de depuración
                this.game.debug = !this.game.debug;
            }
        });

        // Evento: Detecta cuando una tecla es soltada
        window.addEventListener('keyup', e => {
            if (    e.key === 'ArrowDown' ||
                    e.key === 'ArrowUp' ||
                    e.key === 'ArrowLeft' ||
                    e.key === 'ArrowRight' ||
                    e.key === 'Enter' ) {
                // Elimina la tecla de la lista cuando se suelta
                this.keys.splice(this.keys.indexOf(e.key), 1);
            }
            console.log(e.key, this.keys); // Muestra en consola la tecla soltada y la lista actual
        });
    }
}
