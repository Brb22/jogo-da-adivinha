const perguntas = [
    {
        pergunta: "Qual a capital do Brasil?",
        opcoes: ['São Paulo', 'Brasilia', 'Manaus', 'Rio de Janeiro'],
        respostaCerta: 'Brasilia'
    },
    {
        pergunta: "Em que ano o Brasil foi descoberto?",
        opcoes: ['1200', '1897', '1500', '1650'],
        respostaCerta: '1500'
    },
    {
        pergunta: "Qual o maior país do mundo em extensão territorial?",
        opcoes: ['China', 'Estados Unidos', 'Rússia', 'Brasil'],
        respostaCerta: 'Rússia'
    },
    {
        pergunta: "Quantas estrelas tem a bandeira do Brasil?",
        opcoes: ['24', '26', '27', '30'],
        respostaCerta: '27'
    },
    {
        pergunta: "Qual linguagem de programação você está aprendendo?",
        opcoes: ['Python', 'JavaScript', 'Java', 'C++'],
        respostaCerta: 'JavaScript'
    },
    {
        pergunta: "Quem inventou o telefone?",
        opcoes: ['Thomas Edison', 'Nikola Tesla', 'Alexander Graham Bell', 'Albert Einstein'],
        respostaCerta: 'Alexander Graham Bell'
    },
    {
        pergunta: "Qual o planeta mais próximo do Sol?",
        opcoes: ['Vênus', 'Terra', 'Marte', 'Mercúrio'],
        respostaCerta: 'Mercúrio'
    },
    {
        pergunta: "Quantos jogadores tem um time de futebol em campo?",
        opcoes: ['9', '10', '11', '12'],
        respostaCerta: '11'
    },
    {
        pergunta: "Qual o país com mais copas do mundo?",
        opcoes: ['Alemanha', 'Argentina', 'Brasil', 'Itália'],
        respostaCerta: 'Brasil'
    },
    {
        pergunta: "Qual o menor país do mundo?",
        opcoes: ['Mônaco', 'San Marino', 'Vaticano', 'Liechtenstein'],
        respostaCerta: 'Vaticano'
    }
]

let acertos = 0
let erros = 0

for (let i = 0; i < perguntas.length; i++) {
    alert(`
${perguntas[i].pergunta}

1 - ${perguntas[i].opcoes[0]}
2 - ${perguntas[i].opcoes[1]}
3 - ${perguntas[i].opcoes[2]}
4 - ${perguntas[i].opcoes[3]}
    `)

    const resposta = Number(prompt("Digite o número da sua resposta:"))
    const respostaUsuario = perguntas[i].opcoes[resposta - 1]

    if (respostaUsuario === perguntas[i].respostaCerta) {
        alert("✅ Correto!")
        acertos++
    } else {
        alert(`❌ Errado! A resposta certa era: ${perguntas[i].respostaCerta}`)
        erros++
    }
}

alert(`Fim do quiz!\n\nAcertos: ${acertos}\nErros: ${erros}`)