// Variables globales y selección de elementos del DOM
let carrito = [];
const contenedorProductos = document.getElementById("contenedor-productos");
const contenedorCarrito = document.getElementById("items-carrito");
const totalPrecioDOM = document.getElementById("precio-total");
const totalHeaderDOM = document.getElementById("total-header");
const botonFinalizar = document.getElementById("boton-finalizar");

// 1. ASINCRONISMO Y FETCH: Obtenemos los datos del JSON de manera asíncrona
async function cargarMenu() {
    try {
        const respuesta = await fetch("data/data.json");
        const productos = await respuesta.json();
        renderizarProductos(productos);
    } catch (error) {
        Swal.fire({
            icon: "error",
            title: "Error de conexión",
            text: "No se pudo cargar el menú en este momento."
        });
    }
}

// 2. MANIPULACIÓN DEL DOM: Creamos las tarjetas de productos dinámicamente
function renderizarProductos(productos) {
    productos.forEach(producto => {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("tarjeta-producto");
        tarjeta.innerHTML = `
            <h3>${producto.nombre}</h3>
            <div class="emoji-producto">${producto.emoji}</div>
            <p class="precio">$${producto.precio}</p>
            <button class="btn-agregar" id="btn-${producto.id}">Agregar al pedido</button>
        `;
        contenedorProductos.appendChild(tarjeta);

        // 3. EVENTOS: Escuchamos el clic del botón de agregar de esta tarjeta
        const botonAgregar = document.getElementById(`btn-${producto.id}`);
        botonAgregar.addEventListener("click", () => agregarAlCarrito(producto));
    });
}

// 4. LÓGICA DE NEGOCIO: Estructuración y control de los elementos del carro
function agregarAlCarrito(producto) {
    // Uso del método funcional de arrays .find() para comprobar duplicados
    const productoExistente = carrito.find(item => item.id === producto.id);

    if (productoExistente) {
        productoExistente.cantidad++;
    } else {
        carrito.push({ ...producto, cantidad: 1 });
    }

    actualizarCarrito();

    // 5. LIBRERÍA TOASTIFY: Feedback inmediato en formato de notificación flotante
    Toastify({
        text: `🌸 ${producto.nombre} agregado`,
        duration: 2000,
        gravity: "bottom",
        position: "right",
        style: { background: "#ffb7c5", color: "#4a2c32", fontWeight: "bold", borderRadius: "8px" }
    }).showToast();
}

// 6. ACTUALIZACIÓN DEL DOM Y CÁLCULOS DINÁMICOS
function actualizarCarrito() {
    contenedorCarrito.innerHTML = "";

    if (carrito.length === 0) {
        contenedorCarrito.innerHTML = `<p class="carrito-vacio">El carrito está vacío</p>`;
        botonFinalizar.disabled = true;
        botonFinalizar.className = "btn-deshabilitado";
    } else {
        carrito.forEach(item => {
            const itemDOM = document.createElement("div");
            itemDOM.classList.add("item-en-carrito");
            itemDOM.innerHTML = `
                <span>${item.nombre} (x${item.cantidad})</span>
                <span>$${item.precio * item.cantidad}</span>
                <button class="btn-eliminar" id="eliminar-${item.id}">❌</button>
            `;
            contenedorCarrito.appendChild(itemDOM);

            // Vinculamos el evento de eliminación para cada ítem en tiempo real
            const botonEliminar = document.getElementById(`eliminar-${item.id}`);
            botonEliminar.addEventListener("click", () => eliminarDelCarrito(item.id));
        });
        botonFinalizar.disabled = false;
        botonFinalizar.className = "btn-activo";
    }

    // Uso del método funcional .reduce() para calcular el acumulado del total
    const total = carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
    totalPrecioDOM.innerText = total;
    totalHeaderDOM.innerText = total;
}

// 7. LÓGICA DE ELIMINACIÓN: Uso de .filter() para purgar elementos del array
function eliminarDelCarrito(id) {
    carrito = carrito.filter(item => item.id !== id);
    actualizarCarrito();

    Toastify({
        text: "🗑️ Producto eliminado",
        duration: 2000,
        gravity: "bottom",
        position: "right",
        style: { background: "#ff6b6b", color: "white", fontWeight: "bold", borderRadius: "8px" }
    }).showToast();
}

// 8. LIBRERÍA SWEETALERT2: Simulación completa de checkout, validación y cierre de negocio
botonFinalizar.addEventListener("click", () => {
    // Primer paso: Pedimos los datos de entrega usando un input dentro del alert
    Swal.fire({
        title: "Completa tu pedido 🛵",
        input: "text",
        inputLabel: "¿A qué dirección enviamos tu pedido?",
        inputPlaceholder: "Ej: Av. Siempre Viva 742...",
        showCancelButton: true,
        confirmButtonText: "Confirmar y Pagar",
        cancelButtonText: "Volver al carrito",
        confirmButtonColor: "#4a6b42",
        cancelButtonColor: "#ffb7c5",
        // Validación obligatoria para impedir campos vacíos
        preConfirm: (direccion) => {
            if (!direccion.trim()) {
                Swal.showValidationMessage("¡Necesitamos una dirección válida para realizar el envío!");
            }
            return direccion;
        }
    }).then((result) => {
        // Si el usuario ingresó la información y aceptó
        if (result.isConfirmed) {
            // Segundo paso: Alerta final de éxito con el resumen del envío
            Swal.fire({
                title: "¡Pedido Confirmado!",
                text: `El pago fue procesado con éxito. Tu orden será enviada a: ${result.value} 🍵`,
                icon: "success",
                confirmButtonColor: "#4a6b42"
            }).then(() => {
                // Vaciamos el estado de la aplicación una vez concluido el proceso comercial
                carrito = [];
                actualizarCarrito();
            });
        }
    });
});

// Inicialización de la aplicación
cargarMenu();