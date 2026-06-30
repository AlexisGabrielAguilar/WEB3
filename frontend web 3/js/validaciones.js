export function validarLogin(user,pass){

    if(user.trim()===""){

        return "Ingrese el usuario";

    }

    if(pass.trim()===""){

        return "Ingrese la contraseña";

    }

    return "";

}

export function validarProducto(producto){

    if(producto.descripcion.trim()===""){

        return "Ingrese la descripción";

    }

    if(producto.precio<=0){

        return "Precio inválido";

    }

    if(producto.stock<0){

        return "Stock inválido";

    }

    if(producto.categoria.trim()===""){

        return "Ingrese la categoría";

    }

    return "";

}