// Clase que representa un mensaje flotante en la pantalla (ej. puntos obtenidos)
export class FloatingMessage {
    constructor(value, x, y, targetX, targetY) {
        this.value = value; // Contenido del mensaje (ej. "+1", "¡Bien hecho!")
        this.x = x; // Posición inicial en el eje X
        this.y = y; // Posición inicial en el eje Y
        this.targetX = targetX; // Posición objetivo en el eje X
        this.targetY = targetY; // Posición objetivo en el eje Y
        this.markedForDeletion = false; // Indica si debe ser eliminado después de cierto tiempo
        this.timer = 0; // Contador de tiempo de vida del mensaje
    }

    update() {
        // Movimiento progresivo hacia la posición objetivo con interpolación lineal
        this.x += (this.targetX - this.x) * 0.03;
        this.y += (this.targetY - this.y) * 0.03;

        this.timer++; // Incrementa el contador de vida del mensaje

        // Marca el mensaje para eliminación después de cierto tiempo
        if (this.timer > 100) this.markedForDeletion = true;
    }

    draw(context) {
        // Configura el estilo de la fuente del mensaje
        context.font = '20px Creepster';

        // Dibuja el mensaje con un efecto de sombra para mayor visibilidad
        context.fillStyle = 'white';
        context.fillText(this.value, this.x, this.y);
        context.fillStyle = 'black';
        context.fillText(this.value, this.x - 2, this.y - 2);
    }
}
