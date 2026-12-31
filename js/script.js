// ===== PREENCHA AQUI =====
const CONFIG = {
  // Só números, com 55 + DDD. Exemplo de formato: "55DD9XXXXXXXX"
  whatsapp: "",
  // Preços reais, com a unidade. Exemplo de formato: "R$ 00,00 por hora-aula"
  // Deixe "" para mostrar "Valor sob consulta".
  precos: { A: "R$ 50,00", B: "R$ 80,00", AB: "R$ 130,00" },
  // Fotos REAIS de alunos aprovados, com autorização de cada um.
  // Exemplo: { arquivo: "img/alunos/aluno1.webp", descricao: "Maria, categoria B" }
  fotos: [],
};
// =========================

const NOMES = { A: "Moto (categoria A)", B: "Carro (categoria B)", AB: "Carro e moto (categorias A e B)" };

const form = document.getElementById("form-agenda");
const erro = document.getElementById("erro");
const semaforo = document.getElementById("semaforo");
const { nome, local, dia, hora } = form.elements;

// Preços
document.querySelectorAll("[data-preco]").forEach((el) => {
  const preco = CONFIG.precos[el.dataset.preco];
  if (preco) el.textContent = preco;
});

// Horários das 08h às 17h (última aula termina às 18h)
hora.add(new Option("Escolha", ""));
for (let h = 8; h <= 17; h++) {
  const texto = String(h).padStart(2, "0") + ":00";
  hora.add(new Option(texto, texto));
}

// Não deixa escolher data passada
const hoje = new Date();
dia.min = new Date(hoje.getTime() - hoje.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

// Semáforo: acende conforme os campos principais são preenchidos
function atualizarSemaforo() {
  const feitos = [form.elements.categoria.value, nome.value.trim(), local.value.trim()].filter(Boolean).length;
  semaforo.dataset.nivel = feitos;
}
form.addEventListener("input", () => { erro.textContent = ""; atualizarSemaforo(); });
form.addEventListener("change", atualizarSemaforo);

// Botões "Agendar" das categorias já marcam a opção no formulário
document.querySelectorAll("[data-categoria]").forEach((botao) => {
  botao.addEventListener("click", () => {
    form.elements.categoria.value = botao.dataset.categoria;
    atualizarSemaforo();
  });
});

function validar() {
  if (!form.elements.categoria.value) return "Escolha a categoria.";
  if (!nome.value.trim()) return "Escreva seu nome.";
  if (!local.value.trim()) return "Informe seu bairro ou cidade.";
  if (dia.value) {
    const semana = new Date(dia.value + "T12:00").getDay();
    if (dia.value < dia.min) return "Escolha um dia a partir de hoje.";
    if (semana === 0 || semana === 6) return "O atendimento é de segunda a sexta. Escolha outro dia.";
  }
  return "";
}

form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  erro.textContent = validar();
  if (erro.textContent) return;

  const linhas = [
    "Olá! Quero agendar uma aula na Aprimorar.",
    "Nome: " + nome.value.trim(),
    "Categoria: " + NOMES[form.elements.categoria.value],
    "Bairro/cidade: " + local.value.trim(),
    "Dia: " + (dia.value ? dia.value.split("-").reverse().join("/") : "a combinar"),
    "Horário: " + (hora.value || "a combinar"),
  ];
  const mensagem = linhas.join("\n");

  if (!CONFIG.whatsapp) {
    document.getElementById("sem-numero").hidden = false;
    document.getElementById("mensagem").value = mensagem;
    return;
  }
  window.location.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensagem)}`;
});

// ===== Vinheta só na primeira visita da sessão =====
try { sessionStorage.setItem("vinheta", "1"); } catch (e) {}

// ===== Galeria (só aparece quando houver fotos) =====
if (CONFIG.fotos.length) {
  CONFIG.fotos.forEach(({ arquivo, descricao }) => {
    const img = new Image();
    img.src = arquivo; img.alt = descricao; img.loading = "lazy";
    document.getElementById("fotos").append(img);
  });
  document.getElementById("aprovados").hidden = false;
}

// ===== Animações ligadas à rolagem =====
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("animado");
  const texto = document.getElementById("manifesto");
  texto.innerHTML = texto.textContent.trim().split(" ").map((p) => `<span>${p}</span>`).join(" ");
  const palavras = texto.querySelectorAll("span");

  const limitar = (n) => Math.min(1, Math.max(0, n));
  let pedido = false;
  function rolar() {
    pedido = false;
    const t = texto.getBoundingClientRect();
    const lido = limitar((innerHeight * 0.9 - t.top) / (innerHeight * 0.5));
    palavras.forEach((s, i) => s.classList.toggle("apagado", i >= lido * palavras.length));
  }
  const agendar = () => { if (!pedido) { pedido = true; requestAnimationFrame(rolar); } };
  addEventListener("scroll", agendar, { passive: true });
  addEventListener("resize", agendar);
  rolar();
}
