// ==========================================
// CONFIGURAÇÕES DO AVATAR
// ==========================================

let corAvatar = "#0095ff";
let cabeloAvatar = "topete";

let nomeJogador = "";


// ==========================================
// VARIÁVEIS DO JOGO
// ==========================================

let primeiraCarta = null;
let segundaCarta = null;

let bloqueado = false;

let movimentos = 0;
let paresEncontrados = 0;

let tempo = 0;
let cronometro;

let pontos = 1000;




// ==========================================
// TROCA DE TELAS
// ==========================================

function trocarTela(id){

    document
    .querySelectorAll(".tela")
    .forEach(tela=>{
        tela.classList.remove("ativa");
    });


    document
    .getElementById(id)
    .classList.add("ativa");

}




// ==========================================
// ABRIR PERSONALIZAÇÃO
// ==========================================

function abrirAvatar(){

    trocarTela("telaAvatar");

}



// ==========================================
// ESCOLHA DE COR
// ==========================================

function mudarCor(cor){


    const cores = {

        azul:"#0095ff",

        laranja:"#ff7200",

        roxo:"#8e44ad",

        verde:"#27ae60"

    };


    corAvatar = cores[cor];


    atualizarAvatar();

}




// ==========================================
// ESCOLHA DE CABELO
// ==========================================

function mudarCabelo(tipo){

    cabeloAvatar = tipo;

    atualizarAvatar();

}




// ==========================================
// CRIAÇÃO DO SVG DINÂMICO
// ==========================================


function gerarAvatar(){


let cabelo = "";


if(cabeloAvatar==="topete"){

cabelo = `
<path d="
M55 60
Q100 10 145 60
"
fill="#333"/>
`;

}



if(cabeloAvatar==="cacheado"){

cabelo = `
<circle cx="70" cy="50" r="18" fill="#333"/>
<circle cx="100" cy="35" r="22" fill="#333"/>
<circle cx="130" cy="50" r="18" fill="#333"/>
`;

}



if(cabeloAvatar==="longo"){

cabelo = `
<path d="
M45 70
Q100 5 155 70
L150 120
L50 120
Z
"
fill="#333"/>
`;

}



if(cabeloAvatar==="nenhum"){

cabelo="";

}




return `

<svg 
width="200"
height="200"
viewBox="0 0 200 200"
xmlns="http://www.w3.org/2000/svg">


<circle
cx="100"
cy="110"
r="70"
fill="${corAvatar}"
/>


${cabelo}



<circle
cx="70"
cy="100"
r="16"
fill="white"
/>


<circle
cx="130"
cy="100"
r="16"
fill="white"
/>



<circle
cx="70"
cy="102"
r="7"
fill="#333"
/>


<circle
cx="130"
cy="102"
r="7"
fill="#333"
/>



<path
d="
M70 140
Q100 165 130 140
"
stroke="#333"
stroke-width="6"
fill="none"
stroke-linecap="round"
/>


</svg>

`;

}




// ==========================================
// ATUALIZAR AVATAR NA TELA
// ==========================================

function atualizarAvatar(){


let preview =
document.getElementById(
"avatarPreview"
);



if(preview){

preview.innerHTML =
gerarAvatar();

}



}




// ==========================================
// INICIAR JOGO
// ==========================================


function iniciarJogo(){



nomeJogador =
document
.getElementById("nomeJogador")
.value
.trim();



if(nomeJogador===""){

alert(
"Digite seu nome antes de começar"
);

return;

}



document
.getElementById(
"nomeExibido"
)
.innerHTML =
nomeJogador;



document
.getElementById(
"miniAvatar"
)
.src =
"data:image/svg+xml;charset=utf-8,"
+
encodeURIComponent(
gerarAvatar()
);



trocarTela(
"telaJogo"
);



iniciarMemoria();



}






// ==========================================
// PALAVRAS DO JOGO
// ==========================================


const palavras=[


"Caloroso",
"Caloroso",

"Empatia",
"Empatia",

"Acolhimento",
"Acolhimento",


"Simples",
"Simples",

"Clareza",
"Clareza",

"Agilidade",
"Agilidade",


"Resolutivo",
"Resolutivo",

"Solução",
"Solução",

"Resultado",
"Resultado",


"Seguro",
"Seguro",

"Confiança",
"Confiança",

"Proteção",
"Proteção"


];





// ==========================================
// INICIAR MEMÓRIA
// ==========================================

function iniciarMemoria(){


movimentos=0;

paresEncontrados=0;

pontos=1000;

tempo=0;


document
.getElementById(
"movimentos"
)
.innerHTML=0;



criarCartas();


iniciarCronometro();


}






// ==========================================
// CRIAR CARTAS
// ==========================================

function criarCartas(){


let tabuleiro =
document.getElementById(
"tabuleiro"
);


tabuleiro.innerHTML="";



[...palavras]
.sort(
()=>Math.random()-0.5
)
.forEach(palavra=>{


let carta =
document.createElement(
"div"
);



carta.className =
"carta";



carta.dataset.valor =
palavra;



carta.innerHTML=`

<div class="carta-inner">


<div class="frente">

${gerarAvatar()}

</div>


<div class="verso">

${palavra}

</div>


</div>

`;



carta.onclick=virarCarta;



tabuleiro.appendChild(carta);



});



}







// ==========================================
// VIRAR CARTA
// ==========================================


function virarCarta(){


if(
bloqueado ||
this===primeiraCarta
){

return;

}



this.classList.add(
"virada"
);



if(!primeiraCarta){

primeiraCarta=this;

return;

}



segundaCarta=this;


movimentos++;


document
.getElementById(
"movimentos"
)
.innerHTML =
movimentos;



verificarPar();



}





function verificarPar(){



if(
primeiraCarta.dataset.valor ===
segundaCarta.dataset.valor
){


paresEncontrados++;


pontos+=50;


primeiraCarta.classList.add(
"acerto"
);


segundaCarta.classList.add(
"acerto"
);



limparCartas();



if(
paresEncontrados===12
){

finalizar();

}



}

else{


bloqueado=true;


pontos-=10;



setTimeout(()=>{


primeiraCarta.classList.remove(
"virada"
);


segundaCarta.classList.remove(
"virada"
);


limparCartas();



},800);



}



}




function limparCartas(){


primeiraCarta=null;

segundaCarta=null;

bloqueado=false;


}




// ==========================================
// TEMPO
// ==========================================

function iniciarCronometro(){


clearInterval(cronometro);



cronometro=setInterval(()=>{


tempo++;


let min =
Math.floor(
tempo/60
);


let seg =
tempo%60;



document
.getElementById(
"tempo"
)
.innerHTML =
`${String(min).padStart(2,"0")}:${String(seg).padStart(2,"0")}`;



},1000);



}





// ==========================================
// FINALIZAÇÃO
// ==========================================


function finalizar(){


clearInterval(
cronometro
);


pontos+=100;


salvarRanking();



setTimeout(()=>{


trocarTela(
"telaFinal"
);



document
.getElementById(
"resultadoNome"
)
.innerHTML =
nomeJogador;



document
.getElementById(
"resultado"
)
.innerHTML=

`
Tempo: ${tempo} segundos
<br><br>

Movimentos: ${movimentos}

<br><br>

Pontuação: ${pontos}

`;



},700);



}





// ==========================================
// RANKING
// ==========================================


function salvarRanking(){


let ranking =
JSON.parse(
localStorage.getItem(
"ranking"
)
)
||[];



ranking.push({

nome:nomeJogador,

pontos:pontos,

tempo:tempo

});



ranking.sort(
(a,b)=>
b.pontos-a.pontos
);



localStorage.setItem(

"ranking",

JSON.stringify(
ranking.slice(0,10)
)

);



}




// ==========================================
// REINICIAR
// ==========================================

function reiniciar(){

trocarTela(
"telaInicial"
);

}