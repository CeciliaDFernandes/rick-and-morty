// ============================================================
// Configuração
// ============================================================
const API_BASE = "https://rickandmortyapi.com/api/character";

// Referências do DOM
const galeriaEl = document.getElementById("galeria");
const statusEl = document.getElementById("status");
const selectPagina = document.getElementById("pagina");
const botaoRecarregar = document.getElementById("recarregar");

// ============================================================
// Funções utilitárias de UI (mostrar estados na tela)
// ============================================================
function mostrarCarregando() {
  statusEl.className = "status carregando";
  statusEl.textContent = "Carregando...";
  galeriaEl.replaceChildren();
}

function mostrarErro(mensagem) {
  statusEl.className = "status erro";
  statusEl.textContent = mensagem;
  galeriaEl.replaceChildren();
}

function limparStatus() {
  statusEl.className = "status";
  statusEl.textContent = "";
}

// ============================================================
// Buscar dados da API (async/await + resposta.ok + fetch)
// ============================================================
async function buscarPersonagens(pagina) {
  const resposta = await fetch(`${API_BASE}?page=${pagina}`);

  if (!resposta.ok) {
    // 404 na Rick and Morty significa "página vazia"
    if (resposta.status === 404) {
      throw new Error("Nenhum personagem encontrado nesta página.");
    }
    throw new Error(`Falha na requisição (status ${resposta.status}).`);
  }

  const dados = await resposta.json();

  // Se a API não devolver resultados, tratamos como "não encontrado"
  if (!dados.results || dados.results.length === 0) {
    throw new Error("Nenhum personagem encontrado.");
  }

  return dados.results;
}

// ============================================================
// Criar UM cartão (createElement + textContent, sem innerHTML)
// ============================================================
function criarCartao(personagem) {
  const cartao = document.createElement("article");
  cartao.className = "cartao";

  // Imagem
  const img = document.createElement("img");
  img.src = personagem.image;
  img.alt = `Foto de ${personagem.name}`;
  img.loading = "lazy";

  // Container de info
  const info = document.createElement("div");
  info.className = "cartao-info";

  // Nome
  const nome = document.createElement("h2");
  nome.textContent = personagem.name;

  // Status (com cor conforme Alive/Dead/unknown)
  const statusLinha = document.createElement("p");
  const badge = document.createElement("span");
  badge.className = "status-badge " + personagem.status.toLowerCase();
  badge.textContent = personagem.status;
  statusLinha.append("Status: ", badge);

  // Espécie
  const especie = document.createElement("p");
  especie.textContent = `Espécie: ${personagem.species}`;

  // Gênero
  const genero = document.createElement("p");
  genero.textContent = `Gênero: ${personagem.gender}`;

  // Localização
  const local = document.createElement("p");
  local.textContent = `Local: ${personagem.location.name}`;

  // Monta o cartão
  info.append(nome, statusLinha, especie, genero, local);
  cartao.append(img, info);

  return cartao;
}

// ============================================================
// Renderizar todos os cartões
// ============================================================
function renderizarGaleria(personagens) {
  const fragmento = document.createDocumentFragment();
  personagens.forEach((p) => fragmento.appendChild(criarCartao(p)));
  galeriaEl.replaceChildren(fragmento);
}

// ============================================================
// Função principal: orquestra busca + estados + render
// ============================================================
async function carregarPagina(pagina) {
  mostrarCarregando();
  botaoRecarregar.disabled = true;

  try {
    const personagens = await buscarPersonagens(pagina);
    renderizarGaleria(personagens);
    limparStatus();
  } catch (erro) {
    // Mensagem clara e amigável (na página, não no console nem alert)
    const mensagem =
      erro instanceof TypeError
        ? "Não foi possível conectar. Verifique sua internet e tente novamente."
        : erro.message;
    mostrarErro(mensagem);
    console.error(erro); // apenas para depuração
  } finally {
    botaoRecarregar.disabled = false;
  }
}

// ============================================================
// Eventos: interação dispara novas requisições
// ============================================================
selectPagina.addEventListener("change", (e) => {
  carregarPagina(e.target.value);
});

botaoRecarregar.addEventListener("click", () => {
  carregarPagina(selectPagina.value);
});

// Carga inicial
carregarPagina(1);
