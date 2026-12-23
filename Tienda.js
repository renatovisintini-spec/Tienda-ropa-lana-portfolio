window.addEventListener("load", function(){

   const clientelogueado= JSON.parse(localStorage.getItem("clientelogueado")) || [];

   const nombrecliente= document.querySelector("#nombre1");
   nombrecliente.innerHTML=clientelogueado.nombre;

// Identificando elementos
   let imageArray= [];
   let nombreImagen= [];
   let productoNombre=[];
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

   const contenidoCarro= document.querySelector("#carro tbody");

   let key= JSON.stringify(clientelogueado.nombre);

   const carroGuardado= JSON.parse(localStorage.getItem(key));

   if(carroGuardado !== null){window.location.href= "Prueba Intermedia Compra.html";};

   const usuarioregistrado= JSON.parse(localStorage.getItem("clienteregis")) || [];
   const clienteregistrado= usuarioregistrado.find(user=>user.email === clientelogueado.email);

   const filaTotalCompra=document.createElement("tr");

   const carro= document.querySelector("#tablacarro");
   carro.style.display= "block";
   console.log(carro);
   carro.addEventListener("click", eliminar_sumar);

   const listaProductos= document.querySelector("#lista_productos");
   listaProductos.addEventListener("click", agregar_producto);

   const botonVaciarCarro= document.querySelector("#vaciar-carro");
   botonVaciarCarro.addEventListener('click', vaciarCarro);

   const hacerpedido= document.querySelector("#btn_hacer-pedido");
      if (hacerpedido){
         hacerpedido.addEventListener('click', hacer_pedido);
         };
//////////////////////////////////////////////////////////////////////////////////////
   function agregar_producto(e){

      e.preventDefault();

      if (e.target.classList.contains("agregar-carro")){

         const cardimagen= e.target.parentElement.parentElement.querySelector(".card img");
         console.log(cardimagen);

         getDatosProducto(e.target.parentElement.parentElement);
         }
      }
///////////////////////////////////////////////////////////////////////////////////////////
   function getDatosProducto(e){

      const datosProducto={
         imagen_producto: e.querySelector("img"),
         titulo_producto: e.querySelector("h7").textContent,
         precio_producto: e.querySelector("p").textContent,
         id_producto: e.querySelector("a").getAttribute("data-id"),
         cantidad:1,
         };

      var arrayPrecio= datosProducto.precio_producto.split(" ");
      const precioASumar= parseInt(arrayPrecio[0]);
      precioTotal= precioTotal + precioASumar;

      for(let i=0; i<productosCarro.length; i++){
         if (productosCarro[i].id_producto == datosProducto.id_producto){
             productosCarro[i].cantidad++;
             agregarACarro();
             return;
            };
         };
      productosCarro.push(datosProducto);
      agregarACarro();

      nombreImagen[i]= productosCarro[i].imagen_producto;
      var imagenblob= nombreImagen[i];
      productoNombre[i]=productosCarro[i].titulo_producto;
      var nombreblob= productoNombre[i]

      canvastoblob(imagenblob,nombreblob,clientelogueado.email);
      i= i+1;
   }
//////////////////////////////////////////////////////////////////////////////////////////
   function agregarACarro(e){

   contenidoCarro.innerHTML="";

   var botonMas= document.createElement("boton_mas");
   botonMas.setAttribute("id", "botonM");
   botonMas.addEventListener("click", sumar_producto);
   botonMas.innerHTML= "+";
   document.querySelector("btnmas");

   productosCarro.forEach(producto=>{
      const filaTabla=document.createElement("tr");

      const divClonado = producto.imagen_producto.cloneNode(true);
      divClonado.setAttribute("style", "width: 100px");
      divClonado.setAttribute("style", "height: 100px");
      filaTabla.setAttribute("style", "id: rowcompras");
      filaTabla.append(divClonado);

      filaTabla.innerHTML += `<td style="text-align:center; vertical-align:middle;">${producto.titulo_producto}</td>`
                          + `<td style="text-align: center; vertical-align:middle;">${producto.precio_producto}</td>`
                          + `<td style="text-align: center; vertical-align:middle;">${producto.cantidad}</td>`
                          + `<td style="vertical-align:middle;"><a href="#" style="color: white; font-size: 22px; font-weight: bold; vertical-align:bottom;" class="sumar-producto" dataId="${producto.id_producto}">+</a></td>`
                          + `<td style="vertical-align:middle;"><a href="#" style="color: white; font-size: 26px; font-weight: bold;" class="borrar-producto" dataId="${producto.id_producto}">-</a></td>`
                          ;
      contenidoCarro.append(filaTabla);
      });

      const filaBlanca=document.createElement("tr");
       filaBlanca.innerHTML += `<td style= "border-right: none; border-left: none; background-color: transparent;"></td>`;

       const filaTotal=document.createElement("tr");
       filaTotal.setAttribute("style","id: rowpreciototal");
       filaTotal.innerHTML += `<td style="text-align:right; border-right: none;"></td>`
                           + `<td style="text-align:center; border-left: none;">Precio  total   €</td>`
                           + `<td style="text-align: center; border: solid red 2px; font-weight: bold;">${precioTotal}</td>`;

       contenidoCarro.append(filaTotal);
      contenidoCarro.append(filaBlanca);

       let key= JSON.stringify(clientelogueado.nombre);

       carroCliente= [clientelogueado, productosCarro, precioTotal];

      localStorage.setItem(key, JSON.stringify(carroCliente));
   }
////////////////////////////////////////////////////////////////////////////////////////////////////
   function eliminar_sumar(e){
   e.preventDefault();
      if(e.target.classList.contains("borrar-producto")) eliminar_producto(e);
      if(e.target.classList.contains("sumar-producto")) sumar_producto(e);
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
////////////////////////////////////////////////////////////////////////////////////
   function eliminar_producto(e){
      var productosCarroAlt= productosCarro;
      var productosMantenidos=[];
      var productosEliminados=[];

      const productoId= e.target.getAttribute("dataId");
      productosMantenidos= productosCarro.filter(producto=>producto.id_producto!=productoId);

      productosEliminados= productosCarro.filter(producto=>producto.id_producto==productoId);

      const precioR= e.target.getAttribute("p");
      const precioARestar= productosEliminados.find((producto)=>producto.producto_precio==precioR);

      if(precioARestar.cantidad >1){
         precioARestar.cantidad--
         productosCarro= productosCarroAlt;
         }
      else{
         productosCarro=productosMantenidos;
         };

      var arrayPrecio= precioARestar.precio_producto.split(" ");
      const restarPrecio= parseInt(arrayPrecio[0]);
      precioTotal= precioTotal - restarPrecio;

       agregarACarro();
   }
///////////////////////////////////////////////////////////////////////////////////
   function sumar_producto(e){

      const productoId= e.target.getAttribute("dataId");
      const productosSeleccionado= productosCarro.filter(producto=>producto.id_producto==productoId);
      const precioSu= e.target.getAttribute("p");
      const precioASumar= productosSeleccionado.find((producto)=>producto.producto_precio==precioSu);
      const cantidadSumar= productosSeleccionado[0].cantidad;
      productosSeleccionado[0].cantidad++
      var arrayPrecioS= precioASumar.precio_producto.split(" ");
      const sumarPrecio= parseInt(arrayPrecioS[0]);
      precioTotal= precioTotal + sumarPrecio;

      agregarACarro();
   }
///////////////////////////////////////////////////////////////////////////////////////
   function hacer_pedido(e){
            e.preventDefault();
      window.location.href= "Prueba Pedido.html";
   }
///////////////////////////////////////////////////////////////////////////////////////////
   function canvastoblob(imagen,nombre,cliente){
      let img = imagen;
      let canvas = document.createElement('canvas');

      let context = canvas.getContext('2d');
      canvas.width = "200";
      canvas.height = "160";
      context.drawImage(img, 0, 0, canvas.width, canvas.height);

      canvas.toBlob((blob) =>{var imgBlob= blob;
      guardarImagenEnIndexedDB(blob,nombre,clientelogueado.email);
                             }, "image/jpeg", 0.9);
   }
////////////////////////////////////////////////////////////////////////////////
   function guardarImagenEnIndexedDB(imagenblob, nombreblob, cliente){
      var dbRequest = indexedDB.open(cliente, 1);

      dbRequest.onupgradeneeded = function(e) {
         var db = e.target.result;
         db.createObjectStore('imagenes', {keyPath: "id", autoIncrement: true});
         };

      dbRequest.onsuccess = function(e) {
         var db = e.target.result;
         var tx = db.transaction('imagenes', 'readwrite');
         var store = tx.objectStore('imagenes');
         var item = {
           nombre: nombreblob,
           imagen: imagenblob,
           };

        store.put(item);
        };
   }
});
//////////////////////////////////////////////////////////////
