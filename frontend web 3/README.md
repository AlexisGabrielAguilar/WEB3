# Frontend 

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript 
- Fetch API
- JWT (JSON Web Token)

---

## Requisitos

Para de ejecutar este proyecto es necesario:

- Tener instalado Node.js.
- Tener el backend en ejecución.
- Utilizar un navegador 

---

## Ejecución

1. Clonar el repositorio del frontend.

2. Clonar el repositorio del backend.

3. Instalar las dependencias del backend.

4. Iniciar el servidor backend.

5. Abrir el proyecto frontend utilizando un servidor local ("Live server").

6. Acceder a la aplicación desde el navegador.

---

## Estructura del proyecto

```text
frontend/
│
├── css/
│
├── js/
│   ├── auth.js
│   ├── config.js
│   ├── request.js
│   ├── productos.js
│   ├── validaciones.js
│   └── ...
│
├── index.html
└── README.md
```

---

## Funcionalidades

- Inicio de sesión mediante JWT.
- Almacenamiento del token durante la sesión.
- Consumo de endpoints protegidos.
- Gestión de productos.
- Cierre de sesión.
- Validaciones del lado del cliente.
- Manejo de errores.

---

## Seguridad implementada

### Prevención de XSS

Para prevenir ataques **Cross Site Scripting (XSS)** se aplicaron las siguientes medidas:

- No se utiliza `innerHTML` con datos provenientes del usuario o del backend.
- La información se inserta utilizando `textContent` y `createElement()`, evitando la ejecución de código HTML o JavaScript.

### Validación de datos

Se realizan validaciones del lado del cliente antes de enviar la información al servidor para evitar datos inválidos y mejorar la experiencia del usuario.

### Almacenamiento del JWT

El Access Token se almacena utilizando **sessionStorage**.

Se eligió esta estrategia porque:

- El token permanece disponible mientras la pestaña esté abierta, para datos no tan sencibles puede ser mas comodo.
- Se elimina automáticamente al cerrar la pestaña o el navegador.


El token se envía automáticamente en cada solicitud protegida mediante el encabezado:

```http
Authorization: Bearer <token>
```

### Manejo de errores

La aplicación informa los errores de forma controlada, evitando exponer información sensible del servidor o detalles internos de la aplicación.

---

## Integración con el Backend

El frontend consume la API REST desarrollada en Node.js y Express utilizando la **Fetch API**.

Los endpoints protegidos requieren autenticación mediante JWT, enviando el token en el encabezado `Authorization`.

---

