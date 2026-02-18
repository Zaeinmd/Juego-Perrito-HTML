// Clase que representa una capa individual del fondo
class Layer {
    constructor(game, width, height, speedModifier, image) {
        this.game = game;
        this.width = width;
        this.height = height;
        this.speedModifier = speedModifier; // Modificador de velocidad para efecto de parallax
        this.image = image;
        this.x = 0; // Posición horizontal inicial
        this.y = 0; // Posición vertical inicial
    }

    update() {
        // Si la imagen se ha desplazado completamente hacia la izquierda, reinicia su posición
        if (this.x < -this.width) this.x = 0;
        else this.x -= this.game.speed * this.speedModifier; // Desplaza la capa según la velocidad del juego
    }

    draw(context) {  
        // Dibuja la imagen dos veces para crear el efecto de desplazamiento continuo
        context.drawImage(this.image, this.x, this.y, this.width, this.height);
        context.drawImage(this.image, this.x + this.width, this.y, this.width, this.height);
    }
}

// Clase que representa el fondo completo compuesto por múltiples capas
export class Background {
    constructor(game) {
        this.game = game;
        this.width = 1667; // Ancho de cada imagen de fondo
        this.height = 500; // Altura de cada imagen de fondo

        // Carga las imágenes del fondo desde el documento HTML
        this.layer1image = document.getElementById('layer1');
        this.layer2image = document.getElementById('layer2');
        this.layer3image = document.getElementById('layer3');
        this.layer4image = document.getElementById('layer4');
        this.layer5image = document.getElementById('layer5');

        // Crea las capas del fondo con diferentes velocidades para el efecto parallax
        this.layer1 = new Layer(this.game, this.width, this.height, 0, this.layer1image);
        this.layer2 = new Layer(this.game, this.width, this.height, 0.2, this.layer2image);
        this.layer3 = new Layer(this.game, this.width, this.height, 0.4, this.layer3image);
        this.layer4 = new Layer(this.game, this.width, this.height, 0.8, this.layer4image);
        this.layer5 = new Layer(this.game, this.width, this.height, 1, this.layer5image);

        // Agrupa todas las capas en un arreglo para facilitar su actualización y renderizado
        this.backgroundLayers = [this.layer1, this.layer2, this.layer3, this.layer4, this.layer5];
    }

    update() {
        // Actualiza cada capa del fondo
        this.backgroundLayers.forEach(layer => {
            layer.update();
        });
    }

    draw(context) {
        // Dibuja cada capa del fondo en orden para mantener la perspectiva correcta
        this.backgroundLayers.forEach(layer => {  
            layer.draw(context);
        });
    }
}
