export class UI {
    constructor(game) {
        this.game = game;
        this.fontSize = 30; // Tamaño de la fuente principal para el texto en pantalla
        this.fontFamily = 'Creepster'; // Fuente utilizada en la interfaz
        this.livesImage = document.getElementById('lives'); // Imagen de vida del jugador
    }

    draw(context) {
        context.save(); // Guarda el estado actual del contexto antes de aplicar estilos

        // Configuración de sombra para mejorar la visibilidad del texto
        context.shadowOffsetX = 2;
        context.shadowOffsetY = 2;
        context.shadowColor = 'white';
        context.shadowBlur = 0;

        // Establece la fuente y color del texto
        context.font = this.fontSize + 'px ' + this.fontFamily;
        context.textAlign = 'left';
        context.fillStyle = this.game.fontColor;

        // Dibuja el puntaje actual del jugador en pantalla
        context.fillText('Puntaje: ' + this.game.score, 20, 50);

        // Muestra el tiempo transcurrido en segundos con una precisión de 1 decimal
        context.font = this.fontSize * 0.8 + 'px ' + this.fontFamily;
        context.fillText('Tiempo: ' + (this.game.time * 0.001).toFixed(1), 20, 80);

        // Dibuja la cantidad de vidas restantes, colocando las imágenes en fila
        for (let i = 0; i < this.game.lives; i++) {
            context.drawImage(this.livesImage, 20 * i + 20, 95, 25, 25);
        }

        // Si el juego ha terminado, muestra un mensaje en el centro de la pantalla
        if (this.game.gameOver) {
            context.textAlign = 'center';
            context.font = this.fontSize * 2 + 'px ' + this.fontFamily;

            if (this.game.score > 5) {
                // Mensaje para una puntuación alta
                context.fillText('Boo-yah', this.game.width * 0.5, this.game.height * 0.5 - 20);
                context.font = this.fontSize * 0.7 + 'px ' + this.fontFamily;
                context.fillText('Buen Juego', this.game.width * 0.5, this.game.height * 0.5 + 20);
            } else {
                // Mensaje para una puntuación baja
                context.fillText('Tu puedes.', this.game.width * 0.5, this.game.height * 0.5 - 20);
                context.font = this.fontSize * 0.7 + 'px ' + this.fontFamily;
                context.fillText('Más suerte la próxima vez', this.game.width * 0.5, this.game.height * 0.5 + 20);
            }
        }

        context.restore(); // Restaura el contexto al estado previo para evitar cambios no deseados
    }
}
