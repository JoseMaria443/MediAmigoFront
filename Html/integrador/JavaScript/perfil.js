const sesion = localStorage.getItem("login")
const u = JSON.parse(sesion)

const botonEdicion = document.getElementById("b-e")
const botonGuardar = document.getElementById("b-g")
const botonEliminar = document.getElementById("b-eli")
const botonCancelar = document.getElementById("b-c")

const tapar = document.getElementById("cubrir-pantalla")
tapar.style.background = "rgba(255, 255, 255, 0.3)"
tapar.style.backdropFilter = "blur(10px)";
tapar.style.visibility = "hidden"

const eliminacion = document.getElementById("eliminarcuenta")
const botonConfirmacion = document.getElementById("eliminar")
const botonRegresar = document.getElementById("noeliminar")

const pantalla = document.getElementById("confirmarcontra")
const pantalla_elim = document.getElementById("confirmarcontraelim")

const entrada = document.getElementById("contra")
const error = document.getElementById("c-err")

const foto = document.getElementById("fotoPerfil1")
const nombre_usuario = document.getElementById("name")
var nombre = document.getElementById("nombre")
var especialidad = document.getElementById("espec")
var titulos = document.getElementById("titulos")
var universidad = document.getElementById("universidad")
var correo = document.getElementById("correo")
var num = document.getElementById("num")
var descripcion = document.getElementById("descripcion")
const horario = document.getElementById("horario")

function añadirDatos(){
    foto.src = u.foto
    nombre.value = u.name
    correo.value = u.email
    num.value = u.phoneNumber
   if (titulos && universidad && descripcion && horario){
        especialidad.value = u.especialidad
        titulos.value = u.titulos
        universidad.value = u.universidad
        descripcion.value = u.descripcion
        horario.value = u.disponibilidad
   }

}

function confirmacion(){
    
    pantalla.style.visibility = "visible"

    const cuadro = document.createElement("div")
    cuadro.classList.add("contra-cuadro")

}

function abrircampos(){
    nombre.disabled = false
    correo.disabled = false
    num.disabled = false
    if (titulos){
        titulos.disabled = false
        universidad.disabled = false
        descripcion.disabled = false
    }
}

function cerrarcampos(){
    nombre.disabled = true
    correo.disabled = true
    num.disabled = true
    if (titulos){
        titulos.disabled = true
        universidad.disabled = true
        descripcion.disabled = true
    }
}

function reiniciar_info(){
    nombre_usuario.innerText = u.name
    nombre.value = u.name
    correo.value = u.email
    num.value = u.phoneNumber
   if (titulos && universidad && descripcion && horario){
        titulos.value = u.Títulos
        universidad.value = u.Universidad
        descripcion.value = u.Descripción
        horario.value = u.Horario
   }
}

botonGuardar.addEventListener('click', function(){
    if(titulos){
        if (nombre.value && correo.value && num.value && titulos.value && universidad.value && descripcion.value){
            botonGuardar.style.visibility = 'hidden'
            botonCancelar.style.visibility = "hidden"
            botonEliminar.style.visibility = "hidden"
            tapar.style.visibility = "visible"
            
            cerrarcampos()
            

            confirmacion()
        }else{
            alert("Uno o varios campos no están completos. Por favor, rellénelos.")
        }
    }else{
        if (nombre.value && correo.value && num.value){
            botonGuardar.style.visibility = 'hidden'
            botonCancelar.style.visibility = "hidden"
            tapar.style.visibility = "visible"
            
            cerrarcampos()
            

            confirmacion()
        }else{
            alert("Uno o varios campos no están completos. Por favor, rellénelos.")
        }
    }
    
})

entrada.addEventListener('keypress', function(evento){
    if (evento.key =='Enter'){
        if (entrada.value == u.contra){
            if(titulos){
                nombre_usuario.innerText = nombre.value
                u.nombre = nombre.value
                u.correo = correo.value
                u.telefono = num.value
                u.titulos = titulos.value
                u.universidad = universidad.value
                u.horario = horario.value
                u.descripcion = descripcion.value
            }else{
                nombre_usuario.innerText = nombre.value
                u.nombre = nombre.value
                u.correo = correo.value
                u.telefono = num.value
            }
            localStorage.setItem("login", JSON.stringify(u))

            tapar.style.visibility = 'hidden'
            pantalla.style.visibility = 'hidden'
            entrada.classList.remove("c-err-brdr")
            error.style.visibility = "hidden"
            entrada.value = ""
        }else{
            error.style.visibility = "visible"
            entrada.classList.add("c-err-brdr")
        }
    }
})

botonEdicion.addEventListener('click', function(){
    abrircampos()
    botonGuardar.style.visibility = "visible"
    botonEliminar.style.visibility = "visible"
    botonCancelar.style.visibility = "visible"
})

botonEliminar.addEventListener('click', function(){
    botonGuardar.style.visibility = 'hidden'
    botonCancelar.style.visibility = "hidden"
    botonEliminar.style.visibility = "hidden"
    tapar.style.visibility = "visible"
    eliminacion.style.visibility = "visible"
})

botonRegresar.addEventListener('click', function(){
    tapar.style.visibility = "hidden"
    eliminacion.style.visibility = "hidden"
})

botonConfirmacion.addEventListener('click', function(){
    eliminacion.style.visibility = "hidden"
    pantalla_elim.style.visibility = "visible"
})

const contra_elim = document.getElementById("contraelim")
const error_elim = document.getElementById("c-err-elim")
contra_elim.addEventListener('keypress', function(evento){
    if (evento.key =='Enter'){
        if (contra_elim.value == usuario.Contraseña){

            tapar.style.visibility = 'hidden'
            pantalla_elim.style.visibility = 'hidden'
            contra_elim.classList.remove("c-err-brdr")
            error_elim.style.visibility = "hidden"
            contra_elim.value = ""

            window.location.replace("/Html/integrador/index.html")
        }else{
            error_elim.style.visibility = "visible"
            contra_elim.classList.add("c-err-brdr")
        }
    }
})

botonCancelar.addEventListener('click', function(){
    cerrarcampos()
    reiniciar_info()
    botonGuardar.style.visibility = "hidden"
    botonEliminar.style.visibility = "hidden"
    botonCancelar.style.visibility = "hidden"
})

tapar.addEventListener('click', function(){
    tapar.style.visibility = "hidden"
    eliminacion.style.visibility = "hidden"
    pantalla.style.visibility = "hidden"
    pantalla_elim.style.visibility = "hidden"
    cerrarcampos()
    reiniciar_info()
    botonGuardar.style.visibility = "hidden"
    botonEliminar.style.visibility = "hidden"
    botonCancelar.style.visibility = "hidden"
})
document.onload = añadirDatos()