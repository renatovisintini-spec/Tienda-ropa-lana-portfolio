window.addEventListener("load", function(){

// Identificando elementos
   let imageArray= [];
   let nombreImagen= [];
   let imagenes= [];
   let i= 0;
   let j= 0;
   let m= 0;

   let precioASumar=0
   let precioTotal=0;
   let precioTotalTotal=0;
   let productosCarro= [];
   let carroCliente=[];
   let clienteCarro=[];
   let clienteCarrosGuardados=[];
   let vaciarcarroCliente=[];
   let borradoCarros=[];
   let mifuncionURL=[];
   let mi_funcion;

   const carro= document.querySelector("#tablacarropedido");
   carro.style.display= "block";

   const finalizarCompra= document.querySelector("#comprar");

   const listaProductos= document.querySelector("#lista_productos");

   let clientelogueado= JSON.parse(localStorage.getItem("clientelogueado")) || [];
console.log(clientelogueado.email);

   const usuarioregistrado= JSON.parse(localStorage.getItem("clienteregis")) || [];
   const clienteregistrado= usuarioregistrado.find(user=>user.email === clientelogueado.email)
console.log(clienteregistrado.nombre);

   const nombrecliente= document.querySelector("#nombre");
   const nombrecliente1= document.querySelector("#nombre1");
   nombrecliente.innerHTML=clienteregistrado.nombre;
   nombrecliente1.innerHTML=clienteregistrado.nombre;
console.log(clienteregistrado.nombre);

   const emailcliente= document.querySelector("#email");
   emailcliente.innerHTML=clienteregistrado.email;
console.log(clienteregistrado.email);

   const botonfinalizarcompra= document.querySelector("#comprar");
   botonfinalizarcompra.addEventListener('click', vaciarCarro);
console.log("compra terminada");

   const contenidoCarro= document.querySelector("#carro tbody");

       let key= JSON.stringify(clientelogueado.nombre);
    const carroGuardado= JSON.parse(localStorage.getItem(key)) || [];
console.log(carroGuardado);
   if(carroGuardado !== []){cargarCarroGuardado()};

   let productosPedido= JSON.parse(localStorage.getItem("productos")) || [];

console.log(productosPedido);


/////////////////////////////////////////////////////////
   function cargarCarroGuardado(e){

      for(let z=0; z<carroGuardado[1].length; z++){
         let producto1= carroGuardado[1][z];
            let key= z+1;
console.log(key);
recuperarImagenEnIndexedDB(clientelogueado.email, key, miImagen);
console.log(mifuncionURL[key]);
setTimeout(function(){

console.log(clientelogueado.email);

console.log(z);
console.log(z,producto1.imagen_producto); //está vacío porque viene de localstorage que no almacena imagenes
console.log(z,producto1.titulo_producto);
console.log(z,producto1.precio_producto);
console.log(z,producto1.cantidad);

         const filaTablaCompra=document.createElement("tr");

       const blobimagen= document.createElement("img");
 console.log(mi_funcion);
       blobimagen.src= mifuncionURL[key];
       blobimagen.style.width= "115px";
       blobimagen.style.height= "110px";
       blobimagen.style.border = "solid white 1px";
      filaTablaCompra.setAttribute("style", "height: 60px");
      filaTablaCompra.append(blobimagen);


      filaTablaCompra.innerHTML +=   `<td style="text-align: center; font-size: 18px; vertical-align:middle;">${producto1.titulo_producto}</td>`
                                   + `<td style="text-align: center; font-size: 18px; vertical-align:middle;">${producto1.precio_producto}</td>`
                                   + `<td style="text-align: center; font-size: 18px; vertical-align:middle;">${producto1.cantidad}</td>`

                                   ;
         contenidoCarro.append(filaTablaCompra);
      }, 5000);
      };

setTimeout(function(){
             const filaTablaTotalCompra=document.createElement("tr");
      console.log(contenidoCarro);

      let totalParcial= carroGuardado[2];
console.log(carroGuardado[2]);
      let precioTotalTotal= precioASumar + totalParcial;
console.log(precioTotalTotal);
      filaTablaTotalCompra.setAttribute("style", "id: rowpreciototalpedido");
      filaTablaTotalCompra.innerHTML += `<td style="text-align:right; border-right: none;"></td>`
                           + `<td style="text-align:center; border-left: none; border-right: none;">Precio   total   €</td>`
                           + `<td style="text-align: center; border: solid red 2px; font-weight: bold;">${precioTotalTotal}</td>`;

     contenidoCarro.append(filaTablaTotalCompra);
       //contenidoCarro.append(filaBlanca);
}, 5000);
};
///////////////////////////////////////////////////////////////////////////////////////////
   function vaciarCarro(e){
   console.log("compra terminada");
      productosCarro=[];
      precioTotal=0;
      contenidoCarro.innerHTML="";
console.log(clientelogueado.nombre);
       let key= JSON.stringify(clientelogueado.nombre);
console.log(key);
      localStorage.removeItem(key);
      var req= indexedDB.deleteDatabase(clientelogueado.email);
      req.onsuccess= function(){
      alert(Clientelogueago.nombre + ", no hay productos en tu carro")};
      window.location.href= "index.html";
   }
////////////////////////////////////////////////////////////////////////////////////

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
