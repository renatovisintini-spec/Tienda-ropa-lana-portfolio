
window.addEventListener("load", function(){

   const nombre= document.querySelector("#nombre");
   const email= document.querySelector("#email");
   const asunto= document.querySelector("#asunto");
   const mensaje= document.querySelector("#mensaje");

   const botonEnviar= document.querySelector("#enviar");

   nombre.addEventListener("blur", validarFormulario);
   email.addEventListener("blur", validarFormulario);
   asunto.addEventListener("blur", validarFormulario);
   mensaje.addEventListener("blur", validarFormulario);

   nombre.addEventListener("click", blanquear);
   email.addEventListener("click", blanquear);
   asunto.addEventListener("click", blanquear);
   mensaje.addEventListener("click", blanquear);


   const objetoFormulario= {
   nombre: "",
   email: "",
   asunto: "",
   mensaje: ""
   };

   const cancelarformulario= document.querySelector("#cancelar");
   cancelarformulario.addEventListener("click", cancelar);

   function validarFormulario(e){
      if(e.target.value.trim()== ""){
      mostrarError(`El campo ${e.target.id} es requerido`, e.target.parentElement);
      return;
         }
      quitaralerta(e.target.parentElement);

      if(e.target.id== "email" && !validarEmail(e.target.value)){
         mostrarError("El email no es correcto",e.target.parentElement);
            };
      objetoFormulario[e.target.name]= e.target.value;
console.log(objetoFormulario);

   comprobarFormulario();
      }

   function comprobarFormulario(){
      if(Object.values(objetoFormulario).includes('')){

         botonEnviar.style.opacity= 0.2;
         botonEnviar.disabled= true;

      }else{
         botonEnviar.style.opacity= 1;
         botonEnviar.disabled= false;
         }
      }
      
   function mostrarError(mensaje, elemento){
      const alerta= elemento.querySelector(".estilocontacto");
      if(alerta)alerta.remove();

      const error = document.createElement("p");
      error.textContent= mensaje ;
      error.classList.add("estilocontacto");
      elemento.appendChild(error);
      }

   function quitaralerta(elemento){
       const alerta= elemento.querySelector(".estilocontacto");
console.log(alerta);
      if(alerta)alerta.remove();
      }

   function validarEmail(email){
      const regex= /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
      const resultado= regex.test(email);
      //console.log(resultado);
      return resultado;
      }

   function blanquear(e){
      e.target.value= "";
      e.target.style.color= "black";
      e.target.style.fontWeight= "normal";
   }
   function enviar(e){
      console.log("blanquear");
      }

      function cancelar(e){
         e.preventDefault();
         window.location.href= "Prueba Contacto.html";
      }
});

