const startDate =
new Date("2025-02-18");

const now =
new Date();

const diff =
now - startDate;

const days =
Math.floor(
diff / (1000*60*60*24)
);

document.getElementById("counter")
.innerHTML =

`
🖤 Mimi & Didi estão juntos há <b>${days}</b> dias 🖤
`;

const text = `

Meu amado Didi,

Se você chegou até aqui,
significa que atravessou o pequeno mundo que criei para nós.

Mas a verdade é que esta não é a última fase.

É apenas mais uma página da nossa história.

Há mais de um ano,
entre bilhões de pessoas,
nossos caminhos se encontraram.

E desde aquele dia,
tudo mudou.

Você transformou dias comuns
em memórias inesquecíveis.

Transformou conversas simples
em momentos que guardo com carinho.

Transformou minha vida
em algo mais bonito.

Eu amo seu jeito.

Amo seus sonhos.

Amo suas qualidades.

Amo até mesmo as pequenas imperfeições
que fazem de você quem você é.

Quando penso em felicidade,
penso em você.

Quando penso em futuro,
penso em você.

Quando penso em amor,
penso em você.

Você é meu melhor amigo.

Meu companheiro.

Meu jogador favorito.

Meu porto seguro.

Meu lugar favorito neste mundo.

Se eu pudesse escrever em todas as estrelas do céu,
ainda não seria suficiente para explicar o tamanho do que sinto.

Porque o amor que tenho por você
não cabe em palavras.

Não cabe em cartas.

Não cabe em livros.

Mas mesmo assim eu queria tentar.

Queria que você soubesse que,
em qualquer universo,
em qualquer realidade,
em qualquer vida...

Eu escolheria você.

Mil vezes.

Sem hesitar.

Obrigado por estes incríveis
1 ano e 3 meses.

Obrigado por existir.

Obrigado por ser meu Didi.

E obrigado por me permitir ser sua Mimi.

Eu te amo hoje.

Amanhã.

E em todos os dias que ainda virão.

Para sempre.

🖤🦇🌹

Com todo meu amor,

Mimi

`;

const letter =
document.getElementById("letter");

let i = 0;

function typeWriter(){

if(i < text.length){

letter.innerHTML += text.charAt(i);

i++;

setTimeout(typeWriter,25);

}

}

typeWriter();

document
.getElementById("secretBtn")
.addEventListener("click",()=>{

document
.getElementById("secretMessage")
.style.display = "block";

});