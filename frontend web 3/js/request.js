import Auth from "./auth.js";

export default async function apiRequest(url,options={}){

    if(!options.headers){

        options.headers={};

    }

    const token=Auth.getToken();

    if(token){

        options.headers.Authorization=token;

    }

    const response=await fetch(url,options);

    if(!response.ok){

        throw new Error("Error en la solicitud");

    }

    return response.json();

}