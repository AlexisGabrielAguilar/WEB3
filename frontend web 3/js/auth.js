const Auth = (()=>{

    return{

        setToken(token){

            sessionStorage.setItem("token",token);

        },

        getToken(){

            return sessionStorage.getItem("token");

        },

        clearToken(){

            sessionStorage.removeItem("token");

        }

    };

})();

export default Auth;