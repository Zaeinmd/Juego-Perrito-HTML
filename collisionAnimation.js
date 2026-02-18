export class collisionAnimation { 
    constructor(game, x, y) {
        this.game = game;
        this.image = document.getElementById('collisionAnimation'); // Imagen de la animación de colisión

        // Dimensiones del sprite en la hoja de animación
        this.spriteWidth = 100;
        this.spriteHeight = 90;

        // Modificador de tamaño para variar la escala de la animación
        this.sizeModifier = Math.random() + 0.5;
        this.width = this.spriteWidth * this.sizeModifier;
        this.height = this.spriteHeight * this * this.sizeModifier; // Error en la multiplicación

        // Posiciona la animación centrada en las coordenadas de colisión
        this.x = x - this.width * 0.5;
        this.y = y - this.height * 0.5;

        // Control de la animación de los frames
        this.frameX = 0;
        this.maxFrame = 4; // Número total de frames de la animación
        this.markedForDeletion = false; // Indica cuándo eliminar la animación

        // Control de velocidad de la animación
        this.fps = Math.random() * 10 + 5; // Velocidad de fotogramas variable
        this.frameInterval = 1000 / this.fps; // Intervalo entre cada cambio de frame
        this.frameTimer = 0; // Temporizador para el control de frames
    }

    draw(context) {
        // Dibuja el frame actual de la animación en la posición correspondiente
        context.drawImage(
            this.image,
            this.frameX * this.spriteWidth, 0, // Recorte en la hoja de sprites
            this.spriteWidth, this.spriteHeight, // Dimensiones del frame recortado
            this.x, this.y, // Posición en la pantalla
            this.width, this.height // Dimensiones escaladas de la animación
        );
    }

    update(deltaTime) {
        // Mueve la animación a la izquierda junto con la velocidad del juego
        this.x -= this.game.speed;

        // Controla el tiempo transcurrido para cambiar de frame
        if (this.frameTimer > this.frameInterval) {
            this.frameX++; // Avanza al siguiente frame
            this.frameTimer = 0;
        } else {
            this.frameTimer += deltaTime;
        }

        // Si se alcanzó el último frame, marca la animación para eliminación
        if (this.frameX > this.maxFrame) this.markedForDeletion = true;
    }
}
