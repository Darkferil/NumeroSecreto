let numeroSecreto=0;
let intentos=0;
let listaDeNumerosSorteados =[]
let numeroMaximo =10


function asignarTextoElemento (Elemento, texto) {
   let ElementoHTML = document.querySelector (Elemento);
   ElementoHTML.innerHTML = texto;
   return;

}

function verificarIntento() {

    let numeroDeUsuario = parseInt (document.getElementById ('numeroUsuario').value);

    console.log(intentos);
    if (numeroDeUsuario=== numeroSecreto) {
        asignarTextoElemento ('p',` Acertaste el numero en ${intentos} ${(intentos===1)? 'intento' :'intentos'}` )
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        //el usuario no acerto
         if (numeroDeUsuario> numeroSecreto) {
           asignarTextoElemento ('p', 'El numero secreto es menor')
         } else {
            asignarTextoElemento('p', 'El numero secreto es mayor')
         }
         intentos++;
         limpiarCaja();
    }



    return;
}
// si quieres halar el elemento por ID  en este caso se declaro la funcion para hacerlo ( y se logra usando #)
function limpiarCaja (){
   document.querySelector('#numeroUsuario').value= '';


}


function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    console.log(numeroGenerado);
    console.log(listaDeNumerosSorteados);
    //Si ya sorteamos todos los numeros 
if(listaDeNumerosSorteados.length == numeroMaximo) {
    asignarTextoElemento('p','Yase sortearon todos los numeros posibles');
} else {
    
}
    // si el numero generado esta incluido en la lista
    if(listaDeNumerosSorteados.includes(numeroGenerado)){

    } else {
        (listaDeNumerosSorteados.push(numeroGenerado))
            return numeroGenerado;
        }
    }


function condicionesIniciales () {
    asignarTextoElemento ('h1' , 'juego del numero secreto!');
    asignarTextoElemento ('p' , `Indica un numero del 1 al ${numeroMaximo}`);
    numeroSecreto= generarNumeroSecreto();
    intentos=1;
}

function reiniciarJuego() {
    //limpiar caja
    limpiarCaja()
    // Indicar mensajes de intervalo de numeros
    condicionesIniciales();
    //Generar el numero aleatorio
    //Desabilitar el boton de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled','true')
    //Inicializar el numero de intentos (reiniciar el contador)
}

condicionesIniciales();



