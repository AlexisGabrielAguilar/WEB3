import Auth from "./auth.js";
import apiRequest from "./request.js";
import { validarProducto } from "./validaciones.js";

const tabla = document.getElementById("tablaProductos");
const mensaje = document.getElementById("mensaje");

async function cargarProductos() {

    try {

        const productos = await apiRequest(
            `${window.CONFIG.API_URL}/productos`
        );

        tabla.textContent = "";

        productos.forEach(p => {

            const fila = document.createElement("tr");

            agregarCelda(fila, p.id);
            agregarCelda(fila, p.descripcion);
            agregarCelda(fila, p.precio);
            agregarCelda(fila, p.stock);
            agregarCelda(fila, p.categoria);

            const acciones = document.createElement("td");

            const editar = document.createElement("button");
            editar.textContent = "Editar";

            editar.onclick = () => editarProducto(p);

            const eliminar = document.createElement("button");
            eliminar.textContent = "Eliminar";

            eliminar.onclick = () => eliminarProducto(p.id);

            acciones.appendChild(editar);
            acciones.appendChild(eliminar);

            fila.appendChild(acciones);

            tabla.appendChild(fila);

        });

    }

    catch {

        mensaje.textContent = "No se pudieron cargar los productos.";

    }

}

function agregarCelda(fila, valor) {

    const td = document.createElement("td");

    td.textContent = valor;

    fila.appendChild(td);

}

document.getElementById("agregar").addEventListener("click", async () => {

    const producto = {

        descripcion: document.getElementById("descripcion").value,

        precio: document.getElementById("precio").value,

        stock: document.getElementById("stock").value,

        categoria: document.getElementById("categoria").value

    };

    const error = validarProducto(producto);

    if (error) {

        mensaje.textContent = error;

        return;

    }

    try {

        await apiRequest(

            `${window.CONFIG.API_URL}/agregar_productos`,

            {

                method: "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify(producto)

            }

        );

        mensaje.textContent = "Producto agregado.";

        cargarProductos();

    }

    catch {

        mensaje.textContent = "Error al agregar.";

    }

});

async function eliminarProducto(id) {

    if (!confirm("¿Eliminar producto?")) return;

    try {

        await apiRequest(

            `${window.CONFIG.API_URL}/productos/${id}`,

            {

                method: "DELETE"

            }

        );

        cargarProductos();

    }

    catch {

        mensaje.textContent = "No fue posible eliminar.";

    }

}

async function editarProducto(p) {

    const descripcion = prompt("Descripción", p.descripcion);

    if (descripcion === null) return;

    const precio = prompt("Precio", p.precio);

    const stock = prompt("Stock", p.stock);

    const categoria = prompt("Categoría", p.categoria);

    await apiRequest(

        `${window.CONFIG.API_URL}/productos/${p.id}`,

        {

            method: "PUT",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                descripcion,

                precio,

                stock,

                categoria

            })

        }

    );

    cargarProductos();

}

document.getElementById("logout").addEventListener("click", () => {

    Auth.clearToken();

    location.href = "index.html";

});

cargarProductos();
