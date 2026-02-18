import { Player } from "./player.js";
import { InputHandler } from "./input.js";
import { Background } from "./background.js"; 
import { FlyingEnemy, ClimbinEnemy, GroundEnemy } from "./enemies.js";
import { UI } from "./UI.js";

// Espera a que la página cargue completamente antes de ejecutar el juego
window.addEventListener('load', function() {
    const canvas = document.getElementById('canvas1');
    const ctx = canvas.getContext('2d');
    canvas.width = 900;
    canvas.height = 500;

    // Clase principal que gestiona el estado y la lógica del juego
    class Game {
        constructor(width, height) {
            this.width = width;
            this.height = height;
            this.groundMargin = 80; // Margen del suelo para posicionar personajes y objetos
            this.speed = 0; // Velocidad inicial del juego
            this.maxSpeed = 3; // Velocidad máxima permitida
            this.background = new Background(this);
            this.player = new Player(this);
            this.input = new InputHandler();
            this.UI = new UI(this);
            this.enemies = []; // Lista de enemigos activos
            this.particles = []; // Lista de partículas activas
            this.collisions = []; // Lista de animaciones de colisión
            this.floatinMessager = []; // Mensajes flotantes en pantalla
            this.maxParticles = 200; // Límite de partículas simultáneas
            this.enemyTimer = 0; // Temporizador para la aparición de enemigos
            this.enemyInterval = 1000; // Intervalo de aparición de enemigos (en ms)
            this.debug = false; // Modo depuración
            this.score = 0; // Puntaje del jugador
            this.fontColor = 'black'; // Color del texto en pantalla
            this.time = 0; // Tiempo de juego transcurrido
            this.maxTime = 200000; // Tiempo máximo antes de terminar el juego
            this.gameOver = false; // Indica si el juego ha terminado
            this.lives = 5; // Vidas del jugador

            // Establece el estado inicial del jugador
            this.player.currentState = this.player.states[0];
            this.player.currentState.enter();
        }

        update(deltaTime) {
            this.time += deltaTime;
            if (this.time > this.maxTime) this.gameOver = true;

            // Actualiza el fondo y el jugador
            this.background.update();
            this.player.update(this.input.keys, deltaTime);

            // Manejo de enemigos
            if (this.enemyTimer > this.enemyInterval) {
                this.addEnemy();
                this.enemyTimer = 0;
            } else {
                this.enemyTimer += deltaTime;
            }

            this.enemies.forEach(enemy => {
                enemy.update(deltaTime);
                if (enemy.markedForDeletion) 
                    this.enemies.splice(this.enemies.indexOf(enemy), 1);
            });

            // Manejo de mensajes flotantes (ej. puntos ganados)
            this.floatinMessager.forEach(message => {
                message.update();
            });

            // Manejo de partículas (efectos visuales)
            this.particles.forEach((particle, index) => {
                particle.update();
                if (particle.markedForDeletion) 
                    this.particles.splice(index, 1);
            });

            // Control de cantidad máxima de partículas
            if (this.particles.length > this.maxParticles) {
                this.particles = this.particles.slice(0, this.maxParticles);
            }

            // Manejo de animaciones de colisión
            this.collisions.forEach((collision, index) => {
                collision.update();
                if (collision.markedForDeletion) 
                    this.collisions.splice(index, 1);
            });
        }

        draw(context) {
            // Dibuja el fondo, jugador y demás elementos en pantalla
            this.background.draw(context);
            this.player.draw(context);

            this.enemies.forEach(enemy => {
                enemy.draw(context);
            });

            this.particles.forEach(particle => {
                particle.draw(context);
            });

            this.collisions.forEach(collision => {
                collision.draw(context);
            });

            this.floatinMessager.forEach(message => {
                message.update(context);
            });

            this.UI.draw(context);
        }

        // Agrega un nuevo enemigo al juego según la velocidad actual
        addEnemy() {
            if (this.speed > 0 && Math.random() < 0.5) 
                this.enemies.push(new GroundEnemy(this));
            else if (this.speed > 0) 
                this.enemies.push(new ClimbinEnemy(this));
            
            this.enemies.push(new FlyingEnemy(this));
        }
    }

    // Instancia principal del juego
    const game = new Game(canvas.width, canvas.height);
    let lastTime = 0; // Almacena el tiempo del último frame

    // Función de animación del juego, mantiene el ciclo de actualización y renderizado
    function animate(timeStamp) {
        const deltaTime = timeStamp - lastTime; // Calcula el tiempo transcurrido entre frames
        lastTime = timeStamp;
        ctx.clearRect(0, 0, canvas.width, canvas.height); // Limpia el lienzo antes de dibujar
        game.update(deltaTime);
        game.draw(ctx);

        // Continua el ciclo si el juego no ha terminado
        if (!game.gameOver) requestAnimationFrame(animate);
    }

    animate(0); // Inicia la animación
});
