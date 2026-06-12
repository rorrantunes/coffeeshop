# 🌸 Sakura & Matcha - Coffee House 🍵

¡Bienvenido a **Sakura & Matcha**! Este proyecto es una aplicación web interactiva (Single Page Application) que simula el proceso comercial completo de una cafetería de especialidad moderna, combinando una estética limpia inspirada en la cultura del té Matcha y los cerezos en flor.

Desarrollado como **Proyecto Final para el curso de JavaScript**, el objetivo principal es demostrar el dominio de la lógica del lenguaje, la manipulación del entorno web y la integración de herramientas modernas de desarrollo frontend.

---

## 🚀 Características del Simulador (Proceso de Negocio)

1. **Carga Dinámica del Menú:** La aplicación no tiene productos fijos en el HTML; consulta una "base de datos" externa para renderizar la carta de manera asíncrona.
2. **Carrito de Compras Interactivo:** El usuario puede agregar productos al pedido. Si el producto ya existe, el simulador incrementa la cantidad automáticamente.
3. **Cálculo de Totales en Tiempo Real:** Centralización del cálculo del precio total acumulado visible tanto en el encabezado como en el desglose del pedido.
4. **Depuración Dinámica (Eliminación):** Permite al usuario remover elementos del carrito al instante si se ha equivocado, recalculando los montos de forma automática.
5. **Simulación de Checkout Avanzado:** Al finalizar la compra, se despliega un flujo de validación que solicita la dirección de envío, procesa el pago ficticio y vacía el estado de la aplicación.

---

## 🛠️ Tecnologías y Conceptos Técnicos Aplicados

Para cumplir con las exigencias técnicas de la evaluación, el código fue estructurado bajo las siguientes directrices:

* **Variables y Ámbito:** Uso exclusivo de las palabras clave modernas `let` y `const` para un manejo seguro del alcance de los datos.
* **Manipulación Estricta del DOM:** Generación e inyección dinámica de nodos HTML (`document.createElement` e `innerHTML`) basados en las interacciones del usuario mediante escuchadores de eventos (`addEventListener`).
* **Métodos Funcionales de Arrays:** Implementación de métodos avanzados para el procesamiento eficiente de colecciones de datos:
    * `.forEach()` para el renderizado y recorrido de elementos.
    * `.find()` para el control de stock y duplicados en el carro.
    * `.reduce()` para la acumulación exacta del costo total del pedido.
    * `.filter()` para la remoción limpia y purga de ítems del carrito.
* **Asincronismo y API Fetch:** Migración de datos locales a un entorno estructurado en formato `.json` (`data/data.json`), consumido mediante peticiones asíncronas con la sintaxis moderna `async / await` y protegido con bloques de control de errores `try / catch`.
* **Eliminación de Elementos Intrusivos y Código Muerto:** Exclusión total de herramientas nativas bloqueantes (`alert`, `prompt`, `confirm`) y limpieza absoluta de mensajes de depuración en la consola (`console.log`).

---

## 📦 Librerías Externas Integradas

Se incorporaron soluciones profesionales mediante servidores CDN para potenciar la experiencia de usuario (UX/UI):
* **Toastify JS:** Utilizada para proveer notificaciones flotantes estéticas y no invasivas cada vez que un producto es añadido o removido del carro.
* **SweetAlert2:** Implementada para gestionar el flujo interactivo de introducción de datos en el checkout (reserva de dirección de envío) y la confirmación final del pedido mediante promesas.

---

## 📂 Estructura del Proyecto

```text
📁 coffeeshop/
├── 📁 css/
│   └── 📄 style.css       # Estilos estéticos avanzados (Matcha & Sakura Palette)
├── 📁 data/
│   └── 📄 data.json       # Base de datos local con el menú estructurado
├── 📁 js/
│   └── 📄 main.js         # Lógica central del simulador en JavaScript puro
└── 📄 index.html          # Punto de entrada de la aplicación y maquetación base
