let botao = document.querySelector("#sortear");

let palavraSecreta = [
    "CORUJA", 
    "GIRAFA", 
    "LEOPARDO", 
    "MORANGO", 
    "ABACAXI", 
    "JABUTICABA", 
    "AURORA BOREAL", 
    "SUPERNOVA", 
    "SATURNO", 
    "FRANCISCO", 
    "CECILIA", 
    "MANUELA", 
    "JOAQUIM", 
    "GABRIELA", 
    "RADIO", 
    "CANECA", 
    "MICROFONE", 
    "NORUEGA", 
    "INGLATERRA", 
    "GROELANDIA",
    "CIUMES",
    "PAIXAO",
    "CURIOSIDADE",
    "ANSIEDADE"
];
let hiddenW = "";
let tentativasRestantes = 7;
let palavraOculta = [];
let letrasTentadas = [];

let palavra = document.querySelector("#palavra");
palavra.innerHTML = palavraOculta.join(" ");

let tentativa = document.querySelector("#tentativas");
let descartade = document.querySelector("#descartados");
let digito = document.querySelector("#campoDigito");
let btn = document.querySelector("#btnTestar");
let statusMensagem = document.querySelector("#status");

botao.addEventListener("click", sorteio);
function sorteio() {
    hiddenW = palavraSecreta[Math.floor(Math.random() * palavraSecreta.length)];
    tentativasRestantes = 7;
    palavraOculta = [];
    letrasTentadas = [];

    for (let i = 0; i < hiddenW.length; i++) {
        palavraOculta.push(hiddenW[i] === " " ? "-" : "_");
    }

    palavra.innerHTML = palavraOculta.join(" ");
    tentativa.innerHTML = tentativasRestantes;
    descartade.innerHTML = "";
    statusMensagem.innerHTML = "";

    for (let i = 1; i <= 7; i++) {
        let parte = document.querySelector(`#parte-${i}`);
        if (parte) {
            parte.style.display = "none";
        }
    }

    btn.disabled = false;
    digito.disabled = false;
    digito.value = "";
    digito.focus();
}

function desenharBoneco(erros) {
    let parte = document.querySelector(`#parte-${erros}`);
    if (parte) {
        parte.style.display = "block";
    }
}

btn.addEventListener("click", testar);
function testar() {
    let letra = digito.value.trim().toUpperCase();
    digito.value = "";
    digito.focus();

    if (letra == "") {
        return;
    }

    letrasTentadas.push(letra);
    let encontrou = false;

    for (let i = 0; i < hiddenW.length; i++) {
        if (hiddenW[i] == letra) {
            palavraOculta[i] = letra;
            encontrou = true;
        }
    }
    if (encontrou) {
        palavra.innerHTML = palavraOculta.join(" ");
    } else {
        tentativasRestantes--;
        tentativa.innerHTML = tentativasRestantes;
        descartade.innerHTML += `${letra}`;

        let erros = 7 - tentativasRestantes;
        desenharBoneco(erros);
    }

    if (tentativasRestantes == 0) {
        statusMensagem.innerHTML = `<p style="color: red;"><strong>PERDEU!</strong> Você foi Enforcado:(.</p>`;
        btn.disabled = true;
        digito.disabled = true;
    } else if (!palavraOculta.includes("_")) {
        statusMensagem.innerHTML = `<p style="color: green;"><strong>GANHOU!</strong> Você fugiu da Forca:).</p>`
        btn.disabled = true;
        digito.disabled = true;
    }
}