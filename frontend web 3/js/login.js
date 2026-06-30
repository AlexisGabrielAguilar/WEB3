import Auth from "./auth.js";
import {validarLogin} from "./validaciones.js";

const form=document.getElementById("loginForm");

const mensaje=document.getElementById("mensaje");

form.addEventListener("submit",async(e)=>{

    e.preventDefault();

    const user=document.getElementById("user").value;

    const pass=document.getElementById("pass").value;

    const error=validarLogin(user,pass);

    if(error){

        mensaje.textContent=error;

        return;

    }

    try{

        const response=await fetch(

            `${window.CONFIG.API_URL}/login`,

            {

                method:"POST",

                headers:{

                    "Content-Type":"application/json"

                },

                body:JSON.stringify({

                    user,

                    pass

                })

            }

        );

        const data=await response.json();

        if(!response.ok){

            mensaje.textContent=data.msg;

            return;

        }

        Auth.setToken(data.token);

        window.location.href="productos.html";

    }

    catch{

        mensaje.textContent="No fue posible conectarse al servidor.";

    }

});