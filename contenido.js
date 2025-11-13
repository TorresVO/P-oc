const Boton = document.querySelector("#agregar_nuevo");
const Formulario = document.querySelector("#formulario");

function nuevo () {
    Formulario.style.display="block";

    
}

const formulario = document.querySelector("#formulario");
function eliminar(){
    formulario.style.display="none";
}

/* creacion y cambio de contenido*/
let contar = 0;
document.addEventListener('DOMContentLoaded', () => {

    const Guardar = document.getElementById("guardar");
    const Contenedor = document.getElementById("contenedor_personaje");
    const imgp = document.getElementById('imagen_personaje');
    const np = document.getElementById('nombre_personaje');
    const ap = document.getElementById('apellido_personaje');
    const fp = document.getElementById('fecha_personaje');
    const ep = document.getElementById('edad_personaje');
    const pp = document.getElementById('personalidad_personaje');
    const hp = document.getElementById('historia_personaje');
    const dp = document.getElementById('datos_personaje');
    
    const personaje = (foto, nombre, apellido, Fecha, Edad, personalidad, apariencia, historia, datos) => {
        contar++;
        Contenedor.innerHTML += `<div class=" personaje">
                        <div class="contenido_personajes">
                            <h1>${contar}</h1>
                            <div class="imgagenes_personajes">
                                <img class="img_oc" src="${foto}">
                            </div>
                            <div class="datos">
                                <p id="nombre_p"> Nombre: ${nombre}</p>
                                <p id="apellido_p">Apellido: ${apellido}</p>
                                <P id="Fecha_p">Fecha: ${Fecha}</P>
                                <p id="edad_p">Edad: ${Edad}</p>
                                <p id="personalidad_p">Personalidad: ${personalidad}</p>
                                <p id="apariencia_p">Apariencia: ${apariencia}</p>
                                <p id="historia_p">Historia: ${historia}</p>
                                <p id="datos_p">Datos: ${datos}</p>
                            </div>
                        </div>
                    </div>`;
    };
    
    Guardar.addEventListener ('click', function(event){
        event.preventDefault();
        const nuevaimagen = imgp.files[0];
        const nuevonombre = np.value;
        const nuevoapellido = ap.value;
        const nuevafecha = fp.value;
        const nuevaedad = ep.value;
        const nuevapersonalidad = pp.value;
        const nuevahistoria = hp.value;
        const nuevosdatos = dp.value;
        
        if (nuevaimagen && nuevonombre && nuevoapellido && nuevafecha && nuevaedad && nuevapersonalidad && nuevahistoria && nuevosdatos) {
            personaje;
            const archivarimg = URL.createObjectURL(nuevaimagen);
            personaje (archivarimg, nuevonombre, nuevoapellido, nuevafecha, nuevaedad, nuevapersonalidad, nuevahistoria, nuevosdatos);
            formulario.style.display="none";
            imgp.value = '';
            np.value = '';
            ap.value = '';
            fp.value = '';
            ep.value = '';
            pp.value = '';
            hp.value = '';
            dp.value = '';
        };
    });
});