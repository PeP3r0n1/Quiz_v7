/* document.getElementById("pergunta").textContent = "take 1"*/
const perguntas = [
{texto:"Qual a liguagem de codigo usada para fazer a estrutura do site?", opcoes:["C#", "Javastcript", "HTML"], correta: 2},
{texto:"Por que o bug tem esse nome?", opcoes:["um inseto entrou nos sistemas de um computado", "o bug parece um inseto", "um inseto cortou os fios de um computador"], correta: 0},
{texto:"Qual a linguagem mais usada em games?", opcoes:["C", "C++", "C#"], correta: 2}
];

let perguntaAtual = 0;
let pontos = 0;

function mostraPergunta() {
    const pergunta = perguntas[perguntaAtual];
    const options = document.querySelectorAll(".option");
    options.forEach(option => {
        option.classList.remove("correta");
        option.classList.remove("errada");
    });
    document.getElementById("pergunta").textContent = pergunta.texto;
    document.getElementById("progresso").textContent = "Pergunta "+(perguntaAtual+1)+" de "+perguntas.length;

        document.getElementById("barra").max = perguntas.length;
        document.getElementById("barra").value = perguntaAtual+1;

    options.forEach((elemento,index) => {
        elemento.textContent = pergunta.opcoes[index];

    });
}

function verificarResposta(respostaEscolhida) {
    const pergunta = perguntas[perguntaAtual];
    const options = document.querySelectorAll(".option");

    if (respostaEscolhida === pergunta.correta) {
        pontos++;
        document.getElementById("resultado").textContent = "CORRETO";
        options[respostaEscolhida].classList.add("correta");
    }
    else {
        document.getElementById("resultado").textContent = "INCORRETO";
        options[respostaEscolhida].classList.add("errada");
        options[pergunta.correta].classList.add("correta");
    }
    perguntaAtual++;

    if (perguntaAtual<perguntas.length) {
        setTimeout(() => {
               document.getElementById("resultado").textContent = "";
               mostraPergunta();
        }, 1000);
    } else {
        document.getElementById("pergunta").textContent = "Fim do quiz";
        document.getElementById("resultado").textContent = "Pontuação "+pontos+"/"+perguntas.length;

            document.getElementById("progresso").textContent = "Finalizado";
            document.getElementById("barra").value = perguntas.length;
    }
}
mostraPergunta();