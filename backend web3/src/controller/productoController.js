// src/controllers/productoController.js

// Por ahora dejamos el array de productos acá adentro
let productos = [
    { id: 1, descripcion: "fideos", precio: 1200, stock: 50, categoria: "alimentos" },
    { id: 2, descripcion: "arroz", precio: 900, stock: 80, categoria: "alimentos" },
    { id: 3, descripcion: "camaron", precio: 3500, stock: 20, categoria: "alimentos" },
    { id: 4, descripcion: "azucar", precio: 1100, stock: 60, categoria: "alimentos" },
    { id: 5, descripcion: "agua", precio: 800, stock: 100, categoria: "bebidas" },
    { id: 6, descripcion: "jugo", precio: 1300, stock: 40, categoria: "bebidas" },
    { id: 7, descripcion: "gaseosa", precio: 1500, stock: 30, categoria: "bebidas" },
    { id: 8, descripcion: "galletas", precio: 1000, stock: 70, categoria: "alimentos" },
    { id: 9, descripcion: "aceite", precio: 2200, stock: 25, categoria: "alimentos" },
    { id: 10, descripcion: "yerba", precio: 2500, stock: 20, categoria: "infusiones" }
];

// 1. OBTENER TODOS LOS PRODUCTOS
exports.obtenerProductos = (req, res) => {
    res.json(productos);
};

// 2. AGREGAR UN PRODUCTO
exports.agregarProducto = (req, res) => {
    const { descripcion, precio, stock, categoria } = req.body;

    const nuevo = {
        id: productos.length > 0 ? productos[productos.length - 1].id + 1 : 1,
        descripcion, 
        precio: parseFloat(precio), 
        stock: parseInt(stock), 
        categoria
    };

    productos.push(nuevo);
    res.status(201).json({ msg: "Producto agregado con éxito", producto: nuevo });
};

// 3. EDITAR UN PRODUCTO
exports.editarProducto = (req, res) => {
    const id = parseInt(req.params.id);
    const producto = productos.find(p => p.id === id);

    if (!producto) return res.status(404).json({ error: "Producto no encontrado" });

    // Modificamos los campos si vienen en el body, sino dejamos lo que estaba
    producto.descripcion = req.body.descripcion || producto.descripcion;
    producto.precio = req.body.precio !== undefined ? parseFloat(req.body.precio) : producto.precio;
    producto.stock = req.body.stock !== undefined ? parseInt(req.body.stock) : producto.stock;
    producto.categoria = req.body.categoria || producto.categoria;

    res.json({ msg: "Producto editado con éxito", producto });
};

// 4. ELIMINAR UN PRODUCTO
exports.eliminarProducto = (req, res) => {
    const id = parseInt(req.params.id);
    const index = productos.findIndex(p => p.id === id);

    if (index === -1) return res.status(404).json({ error: "Producto no encontrado" });

    productos.splice(index, 1);
    res.json({ message: "Producto eliminado con éxito" });
};