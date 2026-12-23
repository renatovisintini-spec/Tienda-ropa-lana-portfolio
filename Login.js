
window.addEventListener("load", function(){

   const login= document.querySelector("#botones");
   login.addEventListener("click", loguear)

   function loguear(e){
      e.preventDefault();
      const email= document.querySelector("#email").value;
      const password= document.querySelector("#password").value;

      const usuarios= JSON.parse(localStorage.getItem("clienteregis")) || [];

      const usuarioValido= usuarios.find(user => user.email === email && user.password === password);

      if (!usuarioValido){
         return alert("Usuario y/o contraseña incorrectos");
         }
      alert(usuarioValido.nombre + " te deseamos que disfrutes de la compra !!");

      localStorage.setItem("clientelogueado", JSON.stringify(usuarioValido));

      window.location.href= "Prueba2 Tienda.html";
   };

});