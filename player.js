import { Sitting, Running, Jumping, Falling, Rolling, Diving, Hit } from "./playerStates.js";
import { collisionAnimation } from "./collisionAnimation.js";
import { FloatingMessage } from "./floatingMessager.js";

// Clase que representa al jugador y maneja su estado, movimiento y colisiones
export class Player {
    constructor(game) {
        this.game = game;
        this.width = 100;
        this.height = 91.3;

        // Posición inicial en el suelo
        this.x = 0;
        this.y = this.game.height - this.height - this.game.groundMargin;

        this.vy = 0; // Velocidad vertical
        this.weight = 1; // Simula el efecto de la gravedad

        this.image = document.getElementById("player"); // Imagen del jugador

        // Control de la animación de sprites
        this.frameX = 0;
        this.frameY = 0;
        this.maxFrame;
        this.fps = 20; // Velocidad de animación en cuadros por segundo
        this.frameInterval = 1000 / this.fps;
        this.frameTimer = 0;

        // Control de movimiento
        this.speed = 0;
        this.maxSpeed = 10;

        // Estados del jugador (sentado, corriendo, saltando, etc.)
        this.states = [
            new Sitting(this.game), 
            new Running(this.game), 
            new Jumping(this.game), 
            new Falling(this.game), 
            new Rolling(this.game), 
            new Diving(this.game),
            new Hit(this.game)
        ];
    }

    update(input, deltaTime) {
        this.checkCollision(); // Verifica colisiones con enemigos
        this.currentState.handleInput(input); // Maneja la entrada del jugador

        // Movimiento horizontal
        this.x += this.speed;
        if (input.includes('ArrowRight') && this.currentState !== this.states[6]) {
            this.speed = this.maxSpeed;
        } else if (input.includes('ArrowLeft') && this.currentState !== this.states[6]) {
            this.speed = -this.maxSpeed;
        } else {
            this.speed = 0;
        }

        // Límite del movimiento horizontal dentro de la pantalla
        if (this.x < 0) this.x = 0;
        if (this.x > this.game.width - this.width) this.x = this.game.width - this.width;

        // Movimiento vertical
        this.y += this.vy;
        if (!this.onGround()) {
            this.vy += this.weight; // Aplica gravedad si el jugador está en el aire
        } else {
            this.vy = 0; // Detiene el movimiento vertical si está en el suelo
        }

        // Asegurar que el jugador no caiga por debajo del suelo
        if (this.y > this.game.height - this.height - this.game.groundMargin) {
            this.y = this.game.height - this.height - this.game.groundMargin;
        }

        // Manejo de la animación de sprites
        if (this.frameTimer > this.frameInterval) {
            this.frameTimer = 0;
            if (this.frameX < this.maxFrame) {
                this.frameX++; // Avanza al siguiente frame de la animación
            } else {
                this.frameX = 0; // Reinicia la animación al llegar al último frame
            }
        } else {
            this.frameTimer += deltaTime;
        }
    }

    draw(context) {
        if (this.game.debug) context.strokeRect(this.x, this.y, this.width, this.height); // Dibuja el área de colisión en modo depuración
        context.drawImage(
            this.image,
            this.frameX * this.width, this.frameY * this.height, // Recorte de la imagen en la hoja de sprites
            this.width, this.height, // Tamaño del recorte
            this.x, this.y, // Posición del jugador en pantalla
            this.width, this.height // Dimensiones del jugador en pantalla
        );
    }

    // Verifica si el jugador está tocando el suelo
    onGround() {
        return this.y >= this.game.height - this.height - this.game.groundMargin;
    }

    // Cambia el estado del jugador y ajusta la velocidad del juego
    setState(state, speed) {
        this.currentState = this.states[state];
        this.game.speed = this.game.maxSpeed * speed;
        this.currentState.enter(); // Ejecuta la lógica de entrada del nuevo estado
    }

    // Detecta colisiones con enemigos y maneja la lógica correspondiente
    checkCollision() {
        this.game.enemies.forEach(enemy => {
            if (
                enemy.x < this.x + this.width &&
                enemy.x + enemy.width > this.x &&
                enemy.y < this.y + this.height &&
                enemy.y + enemy.height > this.y
            ) {
                enemy.markedForDeletion = true; // Marca el enemigo para eliminación

                // Genera una animación de colisión en la posición del enemigo
                this.game.collisions.push(
                    new collisionAnimation(
                        this.game, 
                        enemy.x + enemy.width * 0.5, 
                        enemy.y + enemy.height * 0.5
                    )
                );

                // Si el jugador está en estado de ataque (Rolling o Diving), gana puntos
                if (this.currentState === this.states[4] || this.currentState === this.states[5]) {
                    this.game.score++;
                    this.game.floatinMessager.push(
                        new FloatingMessage('+1', enemy.x, enemy.y, 150, 100)
                    );
                } else {
                    // Si el jugador no está atacando, recibe daño
                    this.setState(6, 0); // Cambia al estado "Hit"
                    this.game.lives--; // Reduce las vidas del jugador

                    // Si las vidas llegan a 0, el juego termina
                    if (this.game.lives <= 0) this.game.gameOver = true;
                }
            }
        });
    }
}
