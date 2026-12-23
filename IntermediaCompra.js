window.addEventListener("load", function(){

   const clientelogueado= JSON.parse(localStorage.getItem("clientelogueado")) || [];
console.log(clientelogueado.email);
console.log(clientelogueado.nombre);

   const nombrecliente= document.querySelector("#nombre1");
   nombrecliente.innerHTML=clientelogueado.nombre;

// Identificando elementos
   let imageArray= [];
   let nombreImagen= [];
   let imagenes= [];
   var image = new Image();
   var img = new Image();
   var mi_funcion;
   let i= 0;
   let j= 0;
   let m= 0;

   let precioTotal=0;
   let productosCarro= [];
   let carroCliente=[];
   let clienteCarro=[];
   let clienteCarrosGuardados=[];
   let vaciarcarroCliente=[];
   let borradoCarros=[];
   let mifuncionURL=[];

   let canvas = document.createElement('canvas');
   const contenidoCarro= document.querySelector("#carro tbody");

       let key= JSON.stringify(clientelogueado.nombre);
    const carroGuardado= JSON.parse(localStorage.getItem(key)) || [];
   if(carroGuardado !== []){cargarCarroGuardado()};

   const usuarioregistrado= JSON.parse(localStorage.getItem("clienteregis")) || [];
   const clienteregistrado= usuarioregistrado.find(user=>user.email === clientelogueado.email);

   const filaTotalCompra=document.createElement("tr");

   const contCompra= document.querySelector("#btn_cont-compra");
      if(contCompra){
      contCompra.addEventListener("click", continuar_compra);
      };

   const botonVaciarCarro= document.querySelector("#vaciar-carro");
   botonVaciarCarro.addEventListener('click', vaciarCarro);

   const hacerpedido= document.querySelector("#btn_hacer-pedido");
      if (hacerpedido){
         hacerpedido.addEventListener('click', hacer_pedido);
         };
//////////////////////////////////////////////////////////////////////////////////////
   function continuar_compra(e){
      e.preventDefault();
      window.location.href= "Prueba ContCompra.html";
      }
///////////////////////////////////////////////////////////////////////////////////////////
   function vaciarCarro(e){
      productosCarro=[];
      precioTotal=0;
      contenidoCarro.innerHTML="";
       let key= JSON.stringify(clientelogueado.nombre);

      localStorage.removeItem(key);
      var req= indexedDB.deleteDatabase(clientelogueado.email);
      req.onsuccess= function(){
      alert(Clientelogueago.nombre + ", no hay productos en tu carro")};
   }
///////////////////////////////////////////////////////////////////////////////////////
   function hacer_pedido(e){
            e.preventDefault();
      window.location.href= "Prueba Pedido.html";
      }
////////////////////////////////////////////////////////////////////////////////
   function cargarCarroGuardado(e){

      for(let z=0; z<carroGuardado[1].length; z++){
         let producto1= carroGuardado[1][z];
            let key= z+1;

         recuperarImagenEnIndexedDB(clientelogueado.email, key, miImagen);

         setTimeout(function(){
         const filaTablaCompra=document.createElement("tr");

         const blobimagen= document.createElement("img");
         blobimagen.src= mifuncionURL[key];
         blobimagen.style.width= "100px";
         blobimagen.style.height= "100px";
         filaTablaCompra.setAttribute("style", "id: rowcompras");
         filaTablaCompra.append(blobimagen);

         const filaBlancaCompra=document.createElement("tr");
         filaBlancaCompra.innerHTML += `<td style= "border-right: none; border-left: none; background-color: transparent"></td>`;


         filaTablaCompra.innerHTML +=   `<td style="text-align: center; vertical-align:middle;">${producto1.titulo_producto}</td>`
                                      + `<td style="text-align: center; vertical-align:middle;">${producto1.precio_producto}</td>`
                                      + `<td style="text-align: center; vertical-align:middle;">${producto1.cantidad}</td>`
                                      + `<td style="vertical-align:middle;"><a href="#" style="color: black; font-size: 22px; font-weight: bold; vertical-align:bottom;"; class="sumar-producto" dataId="${producto1.id_producto}">+</a></td>`
                                      + `<td style="vertical-align:middle;"><a href="#" style="color: black; font-size: 26px; font-weight: bold;" class="borrar-producto" dataId="${producto1.id_producto}">-</a></td>`
                                      ;
         contenidoCarro.append(filaTablaCompra);

         }, 1000);

      };
}
////////////////////////////////////////////////////////////////////////
function recuperarImagenEnIndexedDB(cliente, key, callback){

       var dbRequest = indexedDB.open(cliente, 1);
    dbRequest.onsuccess = function(event) {
        var db = event.target.result;
        var tx = db.transaction('imagenes', 'readonly');
        var store = tx.objectStore('imagenes');
        var request = store.get(key);
        request.onsuccess = function(event) {
        imagenes= request.result;
   mi_funcion= callback(imagenes.imagen);
console.log(mi_funcion);
   mifuncionURL[key]=mi_funcion;
console.log(mifuncionURL[key]);
    };
   };
   return mifuncionURL[key]
}
//////////////////////////////////////////////////////////////
function miImagen(imagen){

const blobUrl = URL.createObjectURL(imagen);
return blobUrl;
};
});
//////////////////////////////////////////////

