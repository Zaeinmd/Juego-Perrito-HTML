# Proyecto Perrito - Endless Runner 🐾

¡Bienvenido a **Proyecto Perrito**! Un emocionante juego de carrera infinita desarrollado en JavaScript puro (Vanilla JS) utilizando la API de **Canvas de HTML5**. Toma el control de un perrito valiente, esquiva enemigos aterradores y domina el arte del movimiento para obtener la mayor puntuación posible.

---

## Cómo ejecutar el proyecto

Para que el juego funcione correctamente (porque usa `type="module"` en JavaScript), es necesario ejecutarlo desde un servidor local.

La forma más sencilla es usando **Live Server en VS Code**.

### Opción Recomendada: Live Server

1. **Abrir el proyecto:** Abre la carpeta del proyecto en **Visual Studio Code**.
2. **Instalar la extensión:** Busca e instala la extensión **Live Server** desde el marketplace.
3. **Ejecutar el proyecto:** * Haz clic derecho sobre el archivo `index.html`.
* Selecciona **"Open with Live Server"**.

---

## Galería del Juego

*Figura 1: Interfaz principal del juego y sistema de fondo Parallax.*
![Inicio del Juego](screenshots/inicio.png)

*Figura 2: Pantalla de fin de juego con resultados finales.*
![Game Over](screenshots/gameover.png)

*Figura 3: Gameplay activo, sistema de partículas y enemigos.*
![Vista del Juego](screenshots/juego.png)

![Ataque y Colisión](screenshots/juego1.png)

---

## Descripción del Proyecto

Este juego utiliza una arquitectura de **Programación Orientada a Objetos (POO)** y una **Máquina de Estados** para gestionar las acciones del jugador.

### Características Principales:

* **Sistema de Estados:** El perrito tiene 7 estados diferentes (Correr, Saltar, Sentarse, Caer, Rodar, Bucear y Herido). Cada estado cambia la lógica de animación y las interacciones con los enemigos.
* **Efecto Parallax:** Un fondo dinámico compuesto por 5 capas que se mueven a distintas velocidades para crear profundidad visual.
* **Enemigos Inteligentes:** * **Voladores:** Siguen una trayectoria sinoidal.
* **Terrestres:** Plantas que obstaculizan el camino.
* **Trepadores:** Arañas que bajan del techo y te obligan a reaccionar rápido.
* **Sistema de Partículas:** Generación dinámica de efectos visuales como polvo, fuego y salpicaduras de agua según el movimiento.
* **Feedback Visual:** Animaciones de explosión al derrotar enemigos y mensajes flotantes de puntos.

---

## Controles

**Flecha Arriba** Saltar 
**Flecha Abajo** Agacharse / Descenso rápido (Diving) 
**Flecha Derecha/Izquierda**  Moverse lateralmente 

---

## Estructura de Módulos

* **`main.js`**: Gestiona el bucle principal del juego y la coordinación de todas las clases.
* **`player.js`**: Contiene la lógica física, movimiento y colisiones del protagonista.
* **`playerStates.js`**: Define el comportamiento específico para cada estado del jugador.
* **`enemies.js`**: Controla la aparición y el comportamiento de los tres tipos de enemigos.
* **`background.js`**: Gestiona el scroll infinito de las capas de fondo.
* **`UI.js`**: Dibuja el puntaje, el tiempo de juego y las vidas en pantalla.
* **`particles.js`**: Clase encargada de los efectos visuales de partículas.

---

## Autoría y Créditos

Este proyecto fue desarrollado por **Zaeinmd Navarrete Marín** con fines educativos y de aprendizaje. 

**Aclaración importante:** El código base y la lógica de este juego no son de mi propiedad intelectual. Este proyecto fue codificado siguiendo las enseñanzas de un autor externo. Mi trabajo consistió en la implementación, estudio y personalización del código para entender el funcionamiento de motores de juego en 2D.
Agradecimientos especiales al autor original por proporcionar los recursos y el conocimiento necesario para completar este juego.

---