const nombre = document.getElementById("nombre")
const ubi = document.getElementById("ubi")
const num = document.getElementById("num")

const foto = document.getElementById("foto")
const fotoPreview = document.getElementById("foto-preview")

const rfc = document.getElementById("rfc")
const rfcPreview = document.getElementById("rfc-preview")

const info = document.getElementById("info")
const contra = document.getElementById("contra")
const contraErr = document.getElementById("err")

const form = document.getElementById("formulario")

function mostrarImagen(id, ref, clase, ida){
    var archivo = ref.files[0]
    if (archivo){
        var lectorArchivo = new FileReader()
        lectorArchivo.readAsDataURL(archivo)
        lectorArchivo.addEventListener('load', function(){
            id.style.display = 'block'
            id.innerHTML ='<br><p>Vista previa de la imagen:</p> <img src="' + this.result + '" class="'+clase+'" id="' + ida +'" />'
        })
    }
}

function validar(){
    if (contra.value == "hola"){
        contra.classList.remove("c-err-brdr")
        contraErr.style.visibility = "hidden"
        return true
    } else {
        contra.classList.add("c-err-brdr")
        contraErr.style.visibility = "visible"
        return false
    }
}

rfc.addEventListener('change', function(){
    mostrarImagen(rfcPreview, rfc, "preview-cons", 2)
})

foto.addEventListener('change', function(){
    mostrarImagen(fotoPreview, foto, "preview-cons", 1)
})

form.addEventListener('submit', function(evento){
    evento.preventDefault()
    if (validar()){
        let fotoEnvio = document.getElementById("1")
        let rfcEnvio = document.getElementById("2")
        let datosJSON = {
            "nombre":`${nombre.value}`,
            "ubicación":`${ubi.value}`,
            "num":`${num.value}`,
            "foto":`${fotoEnvio.src}`,
            "rfc":`${rfcEnvio.src}`,
            "descripción":`${info.value}`
        }
        console.log(datosJSON)
        form.submit()
    }
})