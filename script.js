let cardContainer = document.querySelector(".card-container");
let caixaBusca = document.querySelector("#caixa-busca");
let dados = [];

async function iniciarBusca() {
    // Se os dados ainda não foram carregados, busca do JSON.
    if (dados.length === 0) {
        let resposta = await fetch("data.json");
        dados = await resposta.json();
    }

    const termoBusca = caixaBusca.value.toLowerCase();

    const dadosFiltrados = dados.filter(dado => {
        const nome = dado.nome.toLowerCase();
        const descricao = dado.descricao.toLowerCase();
        return nome.includes(termoBusca) || descricao.includes(termoBusca);
    });

    renderizarCards(dadosFiltrados);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar novos
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p><strong>Período de Atuação:</strong> ${dado.periodo_atuacao || dado.ano || 'Não disponível'}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank">saiba mais</a>
        `
        
        cardContainer.appendChild(article);
    }
}
