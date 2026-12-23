
window.addEventListener("load", function(){

   const nombre= document.querySelector("#nombre");
   const email= document.querySelector("#email");
   const password= document.querySelector("#password");
   const repassword= document.querySelector("#repassword");

   let login= document.querySelector("#login");

   nombre.addEventListener("blur", validarFormulario);
   email.addEventListener("blur", validarFormulario);
   password.addEventListener("blur", validarFormulario);
   repassword.addEventListener("blur", validarFormulario);

   nombre.addEventListener("click", blanquear);
   email.addEventListener("click", blanquear);
   password.addEventListener("click", blanquear);
   repassword.addEventListener("click", blanquear);

   const registrar= document.querySelector("#botones");
   registrar.addEventListener("click", verificarpass);

   let flag= true;
   const icono= document.querySelector("#pass-icon");
   icono.addEventListener("click", iconopass);

   let flagre= true;
   const iconore= document.querySelector("#repass-icon");
   iconore.addEventListener("click", iconorepass);

   function validarFormulario(e){
      nombre.style.color= "black";
      nombre.style.fontWeight= "normal";

      email.style.color= "black";
      email.style.fontWeight= "normal";

      password.style.color= "black";
      password.setAttribute("type", "password");

      repassword.style.color= "black";
      repassword.setAttribute("type", "password");

      if(e.target.value.trim()== ""){
         e.target.value= "¡Campo obligatorio!";
         mostrarAlerta(e);
         }

      if(e.target== email && !validarEmail(email.value)){
         if (!email.value.includes("¡¡ Este e-mail no es válido !!")){
            email.value+= "¡¡ Este e-mail no es válido !!";
            mostrarAlerta(e);
            }
         };

      if(e.target== repassword && repassword.value !== password.value){
         repassword.value= "No coincide con la contraseña";
         mostrarAlerta(e);
      }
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

   function mostrarAlerta(e){
      e.target.style.color= "red";
      e.target.style.fontWeight= "bold";
      }

   function verificarpass(e){
      e.preventDefault();

      if(repassword.value === password.value){
         registracion(e);
      } else {
         alert("Ingresar nuevamente la contraseña y su verificaciçón");
      }
   }

   function registracion(e){
      e.preventDefault();
      const nombre= document.querySelector("#nombre").value;
      const email= document.querySelector("#email").value;
      const password= document.querySelector("#password").value;
      const repassword= document.querySelector("#repassword").value;


      const usuarios= JSON.parse(localStorage.getItem("clienteregis")) || [];

      const usuarioRegistrado= usuarios.find(user => user.email === email && user.password === password);
      if (usuarioRegistrado){
         window.location.href= "Prueba login.html";
         return alert("El usuario ya está registrado");
      }

      usuarios.push({nombre: nombre, email: email, password: password});
      localStorage.setItem("clienteregis", JSON.stringify(usuarios));
      alert("Has sido registrado");

     window.location.href= "Prueba login.html";
   };

   function iconopass(){
      if(flag){
         password.type= "text";
         icono.src= "Tienda/Imgs/Ojo abierto grande.jpg";
         flag= false;
      } else{
         password.type= "password";
         icono.src= "Tienda/Imgs/Ojo cerrado grande.jpg";
         flag= true;
      }
   };

   function iconorepass(){
      if(flagre){
         repassword.type= "text";
         iconore.src= "Tienda/Imgs/Ojor abierto grande.jpg";
         flagre= false;
      } else{
         repassword.type= "password";
         iconore.src= "Tienda/Imgs/Ojor cerrado grande.jpg";
         flagre= true;
      }
   };
});

