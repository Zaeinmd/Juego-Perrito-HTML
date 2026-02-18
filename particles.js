// Clase base para todas las partículas del juego
class Particle {
    constructor(game) {
        this.game = game;
        this.markedForDelation = false; // Indica si la partícula debe ser eliminada
    }

    update() {
        // Actualiza la posición de la partícula en función de la velocidad y la velocidad del juego
        this.x -= this.speedX + this.game.speed;
        this.y -= this.speedY;

        // Reduce el tamaño gradualmente para simular disipación
        this.size *= 0.97;

        // Marca la partícula para eliminación cuando su tamaño es menor a cierto umbral
        if (this.size > 0.5) this.markedForDelation = true;
    }
}

// Partícula de polvo generada por movimientos del personaje
export class Dust extends Particle {
    constructor(game, x, y) {
        super(game);
        this.size = Math.random() * 10 + 10; // Tamaño aleatorio dentro de un rango
        this.x = x;
        this.y = y;
        this.speedX = Math.random(); // Movimiento aleatorio en el eje X
        this.speedY = Math.random(); // Movimiento aleatorio en el eje Y
        this.color = 'rgba(0, 0, 0, 0.2)'; // Color del polvo con transparencia
    }

    draw(context) {
        // Dibuja la partícula como un círculo difuso en la posición actual
        context.beginPath();
        context.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        context.fillStyle = this.color;
        context.fill();
    }
}

// Partícula grande generada al impactar contra superficies (efecto de salpicadura)
export class Splash extends Particle { 
    constructor(game, x, y) {
        super(game);
        this.size = Math.random() * 100 + 100; // Tamaño más grande que las partículas normales
        this.x = x - this.size * 0.4; // Ajuste de posición para que el efecto sea más natural
        this.y = y - this.size * 0.5;
        this.speedX = Math.random() * 6 - 4; // Movimiento horizontal aleatorio
        this.speedY = Math.random() * 2 + 1; // Movimiento vertical inicial
        this.gravity = 0; // Inicialmente sin gravedad
        this.image = document.getElementById('fire'); // Imagen utilizada para representar la partícula
    }

    update() {
        super.update();
        this.gravity += 0.1; // Simula el efecto de la gravedad sobre la partícula
        this.y += this.gravity; // Aumenta la posición vertical con el tiempo
    }

    draw(context) {
        // Dibuja la partícula como una imagen en la posición actual
        context.drawImage(this.image, this.x, this.y, this.size, this.size);
    }
}

// Partícula de fuego con movimiento oscilatorio
export class Fire extends Particle {
    constructor(game, x, y) {
        super(game);
        this.image = document.getElementById('fire'); // Imagen de fuego utilizada para la animación
        this.size = Math.random() * 50 + 50; // Tamaño aleatorio para variar la apariencia
        this.x = x;
        this.y = y;
        this.speedX = 1; // Movimiento leve en el eje X
        this.speedY = 1; // Movimiento leve en el eje Y
        this.angle = 0; // Ángulo de rotación inicial
        this.va = Math.random() * 0.2 - 0.1; // Velocidad de cambio del ángulo
    }

    update() {
        super.update();
        this.angle += this.va; // Modifica el ángulo para generar oscilación
        this.x += Math.sin(this.angle * 5); // Movimiento horizontal oscilatorio
    }

    draw(context) {
        context.save();
        context.translate(this.x, this.y); // Traslada el punto de referencia
        context.rotate(this.angle); // Aplica la rotación para dar efecto de oscilación
        context.drawImage(this.image, -this.size * 0.5, -this.size * 0.9, this.size, this.size);
        context.restore();
    }    
}
