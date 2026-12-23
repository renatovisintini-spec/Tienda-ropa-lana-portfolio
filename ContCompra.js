window.addEventListener("load", function(){

   const clientelogueado= JSON.parse(localStorage.getItem("clientelogueado")) || [];

   const nombrecliente= document.querySelector("#nombre1");
   nombrecliente.innerHTML=clientelogueado.nombre;

// Identificando elementos
   let imageArray= [];
   let nombreImagen= [];
   let productoNombre=[]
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


   let key= JSON.stringify(clientelogueado.nombre);

   const carroGuardado= JSON.parse(localStorage.getItem(key)) || [];
console.log(carroGuardado);
   if(carroGuardado !== []){cargarCarroGuardado()};

   const usuarioregistrado= JSON.parse(localStorage.getItem("clienteregis")) || [];
   const clienteregistrado= usuarioregistrado.find(user=>user.email === clientelogueado.email);

   const filaTotal=document.createElement("tr");

   const carro= document.querySelector("#tablacarro");
   carro.style.display= "block";
   carro.addEventListener("click", eliminar_sumar);

   const listaProductos= document.querySelector("#lista_productos");
   listaProductos.addEventListener("click", agregar_producto);


   const botonVaciarCarro= document.querySelector("#vaciar-carro");
   botonVaciarCarro.addEventListener('click', vaciarCarro);

   const hacerpedido= document.querySelector("#btn_hacer-pedido");
      if (hacerpedido){
         hacerpedido.addEventListener('click', hacer_pedido);
         };
/////////////////////////////////////////////////////////////////////////////////////
   function agregar_producto(e){
      e.preventDefault();

      if (e.target.classList.contains("agregar-carro")){
         const cardimagen= e.target.parentElement.parentElement.querySelector(".card img");

         getDatosProducto(e.target.parentElement.parentElement);
         var t= e.target.parentElement.parentElement.nodeName;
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
      precioASumar= parseInt(arrayPrecio[0]);
      precioTotal= precioTotal + precioASumar;
console.log(productosCarro);
console.log(productosCarro.lenght);
      for(let i=0; i<productosCarro.length; i++){
         if (productosCarro[i].id_producto == datosProducto.id_producto){
             productosCarro[i].cantidad++;
             agregarACarro();
             return;
            };
         };
      productosCarro.push(datosProducto);
console.log(productosCarro);
console.log(productosCarro.lenght);
      agregarACarro(e);

            nombreImagen[i]= productosCarro[i].imagen_producto;
      var imagenblob= nombreImagen[i];
          productoNombre[i]=productosCarro[i].titulo_producto;
      var nombreblob= productoNombre[i]

      canvastoblob(imagenblob,nombreblob,clientelogueado.email);
      i= i+1;
   }
//////////////////////////////////////////////////////////////////////////////////////////
   function agregarACarro(e){
console.log("aquí empieza");
   var botonMas= document.createElement("boton_mas");
   botonMas.setAttribute("id", "botonM");
   botonMas.addEventListener("click", sumar_producto);
   botonMas.innerHTML= "+";
   document.querySelector("btnmas");

console.log(productosCarro);
console.log(productosCarro.lenght);

      productosCarro.forEach(producto=>{
      const filaTablaCompra=document.createElement("tr");

      const divClonado = producto.imagen_producto.cloneNode(true);
      divClonado.setAttribute("style", "width: 100px");
      divClonado.setAttribute("style", "height: 100px");
      filaTablaCompra.setAttribute("style", "id: rowcompras");
      filaTablaCompra.append(divClonado);

      filaTablaCompra.innerHTML += `<td style="text-align:center; vertical-align:middle;">${producto.titulo_producto}</td>`
                                 + `<td style="text-align: center; vertical-align:middle;">${producto.precio_producto}</td>`
                                 + `<td style="text-align: center; vertical-align:middle;">${producto.cantidad}</td>`
                                 + `<td style="vertical-align:middle;"><a href="#" style="color: #FF5733 ; font-size: 22px; font-weight: bold; vertical-align:bottom;"; class="sumar-producto" dataId="${producto.id_producto}">+</a></td>`
                                 + `<td style="vertical-align:middle;"><a href="#" style="color: #FF5733; font-size: 26px; font-weight: bold;" class="borrar-producto" dataId="${producto.id_producto}">-</a></td>`
                                ;
         contenidoCarro.appendChild(filaTablaCompra);
      });

      const filaBlanca=document.createElement("tr");
         filaBlanca.innerHTML += `<td style= "border-right: none; border-left: none; background-color: transparent;"></td>`;

      let totalParcial= carroGuardado[2];
      let precioTotalTotal= precioASumar + totalParcial;
      filaTotal.setAttribute("style", "id= rowpreciototal");
      filaTotal.innerHTML += `<td style="text-align:right; border-right: none;"></td>`
                           + `<td style="text-align:left; border-left: none;">Precio   total   €</td>`
                           + `<td style="text-align: center; border: solid red 2px; font-weight: bold;">${precioTotalTotal}</td>`;

      contenidoCarro.append(filaTotal);
      contenidoCarro.append(filaBlanca);

      let key= JSON.stringify(clientelogueado.nombre);


      carroCliente= [clientelogueado, productosCarro, precioTotalTotal];

      carroGuardado[1].push(productosCarro[0]);
      carroGuardado[2]= carroCliente[2];

      localStorage.setItem(key, JSON.stringify(carroGuardado));
      continuar_compra();
   }
////////////////////////////////////////////////////////////////////////////////////////////////////
   function eliminar_sumar(e){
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
      alert(clientelogueago.nombre + ", no hay productos en tu carro")};
   }
////////////////////////////////////////////////////////////////////////////////////
   function eliminar_producto(e){
      var productosCarroAlt= productosCarro;
      var productosMantenidos=[];
      var productosEliminados=[];

      const productoId= e.target.getAttribute("dataId");

      let p= productoId;
      precioTotal= carroGuardado[2];
console.log(carroGuardado[2]);
console.log(carroGuardado[0,0,1]);

      const productosPreseleccionado= carroGuardado [0,0,1];
      productosMantenidos= productosPreseleccionado.filter(producto=>producto.id_producto!=productoId);

      productosEliminados= productosPreseleccionado.filter(producto=>producto.id_producto==productoId);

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
      carroGuardado[2]= precioTotal;
      cargarCarroGuardado();
      console.log(carroGuardado);
      localStorage.setItem(key, JSON.stringify(carroGuardado));
      continuar_compra();

   }
///////////////////////////////////////////////////////////////////////////////////
   function sumar_producto(e){

      const productoId= e.target.getAttribute("dataId");

      let p= productoId;
      precioTotal= carroGuardado[2];
console.log(carroGuardado);
console.log(carroGuardado[2]);
console.log(carroGuardado[1]);

      precioTotal =carroGuardado[2];

      const productosPreseleccionado = carroGuardado[1] ;
      const productosSeleccionado= productosPreseleccionado.filter(producto=>producto.id_producto==productoId);
      const precioSu= e.target.getAttribute("p");
      const precioASumar= productosSeleccionado.find((producto)=>producto.producto_precio==precioSu);
      const cantidadSumar= productosSeleccionado[0].cantidad;
      productosSeleccionado[0].cantidad++;

      var arrayPrecioS= precioASumar.precio_producto.split(" ");
      const sumarPrecio= parseInt(arrayPrecioS[0]);
      precioTotal= precioTotal + sumarPrecio;
      carroGuardado[2] = precioTotal;
      carroGuardado[1][0][4];
      cargarCarroGuardado();
      console.log(carroGuardado);
      localStorage.setItem(key, JSON.stringify(carroGuardado));
      continuar_compra();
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
         blobimagen.style.height= "105px";
         filaTablaCompra.setAttribute("style", "height: 60px");
         filaTablaCompra.append(blobimagen);

      filaTablaCompra.innerHTML +=   `<td style="text-align: center; font-size: 18px; vertical-align:middle;">${producto1.titulo_producto}</td>`
                                   + `<td style="text-align: center; font-size: 18px; vertical-align:middle;">${producto1.precio_producto}</td>`
                                   + `<td style="text-align: center; font-size: 18px; vertical-align:middle;">${producto1.cantidad}</td>`
                                   + `<td style="vertical-align:middle;"><a href="#" style="color: white; font-size: 22px; font-weight: bold; vertical-align:bottom;"; class="sumar-producto" dataId="${producto1.id_producto}">+</a></td>`
                                   + `<td style="vertical-align:middle;"><a href="#" style="color: white; font-size: 26px; font-weight: bold;" class="borrar-producto" dataId="${producto1.id_producto}">-</a></td>`
                                   ;
         contenidoCarro.append(filaTablaCompra);

         }, 1000);
      }
      setTimeout(function(){
         const filaBlancaCompra=document.createElement("tr");
         filaBlancaCompra.innerHTML += `<td style= "border-right: none; border-left: none;"></td>`;

         const filaTotalcarroGuardado=document.createElement("tr");
         filaTotalcarroGuardado.setAttribute("style","id: rowpreciototal");
         precioTotal =  carroGuardado[2];
         filaTotalcarroGuardado.innerHTML += `<td style="text-align:right; border-right: none;"></td>`
                                          + `<td style="text-align:center; border-left: none;">Precio  total   €</td>`
                                          + `<td style="text-align: center; border: solid red 2px; font-weight: bold;">${precioTotal}</td>`;

         contenidoCarro.append(filaTotalcarroGuardado);
         contenidoCarro.append(filaBlancaCompra);
      }, 1000);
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
         mifuncionURL[key]=mi_funcion;
        };
      };
   return mifuncionURL[key]
   }
//////////////////////////////////////////////////////////////
function miImagen(imagen){

   const blobUrl = URL.createObjectURL(imagen);
   return blobUrl;
}
/////////////////////////////////////////////////////////////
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
////////////////////////////////////////////////////////////////////////
function guardarImagenEnIndexedDB(imagenblob, nombreblob, cliente){
      var dbRequest = indexedDB.open(cliente, 1);

      dbRequest.onupgradeneeded = function(e) {
         var db = e.target.result;
         db.createObjectStore('imagenes', {keyPath: "id", autoIncrement: true});
         };

      dbRequest.onsuccess = function(e){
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
/////////////////////////////////////////////////////////////////////////////
function continuar_compra(e){
   window.location.href= "Prueba ContCompra.html";
   }
})
