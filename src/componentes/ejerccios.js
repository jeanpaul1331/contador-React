// alert("hola")


// let CampoDato=document.getElementById("dato")
let CampoMostrar=document.getElementById("mostrar")
let btnAgregar=document.getElementById("btnAgregar")
let nombre=document.getElementById("nombre")
let edad=document.getElementById("edad")
let tel=document.getElementById("tel")


/// como capturar las pulsaciones del teclado
        // CampoDato.addEventListener("keyup",function(e){

        //         // console.log(e.target.value)

                    

        //         CampoMostrar.innerHTML= `<h1> ${e.target.value} </h1>`   

        // })


        btnAgregar.addEventListener("click",()=>{

        //  console.log(CampoDato.value)
    // CampoMostrar.innerHTML +=`<h1>${CampoDato.value}</h1>`
    // CampoDato.value=""
    // CampoDato.focus()

//     let tm=`
//     <div class="card m-1" style="width: 18rem;">
//         <ul class="list-group list-group-flush">
//             <li class="list-group-item">${nombre.value} </li>
//             <li class="list-group-item">${edad.value}</li>
//             <li class="list-group-item">${tel.value}</li>
//         </ul>
//     </div>
// `
let tm=`
  <tr>
      <th scope="row">${nombre.value}</th>
      <td>${edad.value}</td>
      <td>${tel.value}</td>
      <td><input type="button" class="btn btn-danger" value="Eliminar"  onclick="Eliminar(this)"  id="Eliminar"></td>

      <td><input type="button" class="btn btn-warning" value="Editar"  onclick="Editar(this,'${nombre.value}',${edad.value},${tel.value})"   id="Editar"></td>
    </tr>
`
   CampoMostrar.innerHTML +=tm



   

        })


    // document.getElementById("Eliminar").addEventListener("click",(e)=>{
    //   console.log(e.target)
    // })    

// function sumar(x=0,y=0){

//   console.log(x+y)

//   return 

//   alert("voy Aca");


// }
// sumar(10,90)



function Eliminar(e){

e.parentElement.parentElement.remove()



}

 function Editar(e,nom,ed,te){

  nombre.value=nom
  edad.value=ed
  tel.value=te

  Eliminar(e)

 }





// function eliminar(e){
//     e.parentElement.parentElement.remove()
    
// }

// function editar(e,cc,nombre,edad){

//     console.log(cc + nombre + edad)
//     document.getElementById("cc").value=cc
 
//     document.getElementById("nombre").value=nombre
//     document.getElementById("edad").value=edad


//  eliminar(e)

// }