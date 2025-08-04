const nombre = document.getElementById("nombre")
const correo = document.getElementById("correo")
const pfp = document.getElementById("pfp")
const tel = document.getElementById("tel")
const universidad = document.getElementById("uni")
const titulos = document.getElementById("titulos")
const constancia = document.getElementById("constancia")
const desc = document.getElementById("desc")
const esp = document.getElementById("especialidad")
var pwd = document.getElementById("contra")
var pwd_c = document.getElementById("conf-contra")
var btn_sbmt = document.getElementById("btn_submit")

async function postDatos(datos) {
  try {
    const URL = "http://localhost:7000/users"
    const res = await fetch(URL, {
      method:"POST",
      headers:{"content-type":"application/json"},
      body: JSON.stringify(datos)
    })
    
    if (!res.ok){
      throw new Error(res.status)
    }
  } catch (e) {
    console.error(e)
  }
  
}

if (pfp){
    pfp.addEventListener('change', function(){
        mostrarImagen("pfp-preview", pfp, "preview-pfp")
    })
}

function mostrarImagen(id, ref, clase){
    var mostrado = document.getElementById(id)
    var archivo = ref.files[0]
    if (archivo){
        var lectorArchivo = new FileReader()
        lectorArchivo.readAsDataURL(archivo)
        lectorArchivo.addEventListener('load', function(){
            mostrado.style.display = 'block'
            mostrado.innerHTML ='<br><p>Vista previa de la imagen:</p> <img src="' + this.result + '" class="'+clase+'" />'
        })
    }
}

if (constancia){
    constancia.addEventListener('change', function(){
        mostrarImagen("constancia-preview", constancia, "preview-cons")
    })
}

function validatePassword(){
  if(pwd.value != pwd_c.value) {
    pwd_c.setCustomValidity("Las contraseñas no son iguales.");
  } else {
    pwd_c.setCustomValidity('');
  }
}

pwd.onchange = validatePassword();
pwd_c.onclick = validatePassword();
btn_sbmt.addEventListener('click', function(){
    if(pwd.value != pwd_c.value) {
    pwd_c.setCustomValidity("Las contraseñas no son iguales.");
  } else {
    pwd_c.setCustomValidity('');
  }
})

document.onsubmit = function(event){
  event.preventDefault()
  if (desc){
    var data = {
      "foto": "/Html/integrador/imagenes/empty-pfp.webp",
      "name":nombre.value,
      "especialidad":esp.value,
      "email":correo.value,
      "phoneNumber":tel.value,
      "password":pwd.value,
      "titulos":titulos.value,
      "universidad":universidad.value,
      "horario":horario.value,
      "descripcion":desc.value
    }
    postDatos(data)
    localStorage.setItem("login", JSON.stringify(data))
    window.location.href ="/Html/integrador/Sesion/Iniciada/VistasVet/Hogar/Mascotas.html"
  }else{
    var data = {
      "foto":"/Html/integrador/imagenes/empty-pfp.webp",
      "name":nombre.value,
      "password":pwd.value,
      "email":correo.value,
      "phoneNumber":tel.value
    }
    postDatos(data)
    localStorage.setItem("login", JSON.stringify(data))
    window.location.href ="/Html/integrador/Sesion/Iniciada/VistasUsuario/Hogar/Mascotas.html"
  }
}