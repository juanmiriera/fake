let ParaulaSecreta;
let ArrayParaulaGuions;
let ArrayParaulaSecreta;
let NumErrades = 0;
let NumEncerts = 0;
const Arraylista_letras = [];
const Arraylista_palabras = ["manzana", "melocoton", "gas", "sandia", "agua"];

var input = document.getElementById("lletra");

input.addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    event.preventDefault();
    document.getElementById("boton").click();
  }
});

function Inicialitzar() {

    // ELEMENTS PER REINICIAR LA PARTIDA

    // ELIMINA LOS POP UPS DE GUANYADOR Y PERDEDOR
    document.getElementById("perdedor").style.display = "none";
    document.getElementById("guanyador").style.display = "none";

    // TORNA A LA PRIMERA IMATGE DE L'INICI
    let image = document.getElementById("imagen");
    image.src = "./img/A0.png";

    // REINICIA EL LLISTAT DE LLETRES
    document.getElementById("lista_letras").innerHTML = "";
    let posicion = -1;
    posicion = Math.floor(Math.random()*Arraylista_palabras.length);
    ParaulaSecreta = Arraylista_palabras[posicion];
    ArrayParaulaSecreta = Array.from (ParaulaSecreta);

    // REINICIA ELS INTENTS DE LES DUES VARIABLES

    NumErrades = 0;
    NumEncerts = 0;

    //
    
    ArrayParaulaGuions = [];

    document.getElementById("palabra").innerHTML = "";

    for (let i = 0; i < ArrayParaulaSecreta.length; i++) {
        ArrayParaulaGuions [i] = "_";
        document.getElementById("palabra").innerHTML += `${ArrayParaulaGuions[i]} `;
    }

    document.getElementById("solucion").innerHTML = PalabraSecreta;

    document.getElementById("lletra").focus();
}

function Enviar() {
    let encert = 0;
    let errada = 0;

    let letra_leida = document.getElementById("lletra").value;
    Arraylista_letras.push(letra_leida);
    document.getElementById("lista_letras").innerHTML += `${letra_leida} <br> `;
    
    
    for (let i = 0; i < ArrayParaulaSecreta.length; i++) {
        if (letra_leida == ArrayParaulaSecreta[i]) {
            ArrayParaulaGuions[i] = letra_leida;
            encert++;
            
        }
    }
    
    if (encert > 0) {
        NumEncerts++;
    }
    
    else {
        NumErrades++;
    }
    
    // borrando la palabra para reescribir la palabra modificada
    document.getElementById("palabra").innerHTML = "";
    
    // escribiendo la palabra modificada
    for (let i = 0; i < ArrayParaulaSecreta.length; i++) {
       document.getElementById("palabra").innerHTML += `${ArrayParaulaGuions[i]} `;
    }

    Dibuixar ();
}

function Dibuixar () {
    let image = document.getElementById("imagen")

    switch (NumErrades) {

        case 0: 
            image.src = "./img/A0.png";
            break;

        case 1:
            image.src = "./img/A1.png";
            break;
        
        case 2:
            image.src = "./img/A2.png";
            break;
        
        case 3:
            image.src = "./img/A3.png";
            break;
        
        case 4:
            image.src = "./img/A4.png";
            break;
        
        case 5:
            image.src = "./img/A5.png";
            break;

        case 6:
            image.src = "./img/A6.png";
            break;
    }
    

    //definiendo el final del juego cuando se alcanzan los 6 errores
    if (NumErrades >= 6) {
        document.getElementById("palabra").innerHTML = "";
        for (let i = 0; i < ArrayParaulaSecreta.length; i++) {
       document.getElementById("palabra").innerHTML += `${ArrayParaulaSecreta[i]} `;
    }

    var x = document.getElementById("perdedor");
    x.style.display = "block";

  }

    else if (!ArrayParaulaGuions.includes('_')) {
        document.getElementById("palabra").innerHTML = "";
        for (let i = 0; i < ArrayParaulaSecreta.length; i++) {
            document.getElementById("palabra").innerHTML += `${ArrayParaulaSecreta[i]} `;
        }
        
        var y = document.getElementById("guanyador");
        y.style.display = "block";
        let intentos = NumEncerts + NumErrades;
        document.getElementById("win").innerHTML = `Lo has conseguido en ${intentos} intentos`
        
  }
}