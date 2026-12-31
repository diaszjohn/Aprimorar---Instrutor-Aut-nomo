// Menu mobile
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("#menu-nav");

menuBtn?.addEventListener("click", () => {
    const aberto = nav.classList.toggle("aberto");
    menuBtn.setAttribute("aria-expanded", String(aberto));
});

nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        nav.classList.remove("aberto");
        menuBtn?.setAttribute("aria-expanded", "false");
    });
});

// Selecionar categoria -> preenche o formulário e rola até o agendamento
const selectCat = document.querySelector("#select-categoria");
document.querySelectorAll(".selecionar-cat").forEach((btn) => {
    btn.addEventListener("click", (e) => {
        const card = e.currentTarget.closest(".card");
        const valor = card?.dataset.categoria;
        if (valor && selectCat) {
            selectCat.value = valor;
        }
        document.querySelector("#agendamento")?.scrollIntoView({ behavior: "smooth" });
    });
});

// Barra de progresso da jornada no scroll
const jornada = document.querySelector("#jornada");
const barra = document.querySelector("#progresso-trilha");

window.addEventListener("scroll", () => {
    if (!jornada || !barra) return;
    const rect = jornada.getBoundingClientRect();
    const altura = window.innerHeight;
    const progresso = Math.min(100, Math.max(0, ((altura - rect.top) / (rect.height + altura * 0.3)) * 100));
    barra.style.width = `${progresso}%`;
}, { passive: true });

// Mini-quiz de placas
const perguntas = [
    {
        q: "Placa vermelha octogonal (R-1) significa:",
        opcoes: ["Parada obrigatória", "Dê a preferência", "Proibido estacionar"],
        correta: 0
    },
    {
        q: "Placa amarela com seta em curva acentuada indica:",
        opcoes: ["Retorno à frente", "Curva acentuada", "Pista escorregadia"],
        correta: 1
    },
    {
        q: "Placa azul com 'E' cortado significa:",
        opcoes: ["Estacionamento regulamentado", "Proibido parar", "Proibido estacionar"],
        correta: 2
    }
];

let indiceQuiz = 0;
let pontos = 0;
let respondeu = false;

const elPergunta = document.querySelector("#quiz-pergunta");
const elOpcoes = document.querySelector("#quiz-opcoes");
const elFeedback = document.querySelector("#quiz-feedback");
const elPontos = document.querySelector("#quiz-pontos");

function renderQuiz() {
    const item = perguntas[indiceQuiz];
    if (!item || !elPergunta || !elOpcoes) return;
    respondeu = false;
    elFeedback.textContent = "";
    elPergunta.textContent = item.q;
    elOpcoes.innerHTML = "";

    item.opcoes.forEach((texto, idx) => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = texto;
        b.addEventListener("click", () => {
            if (respondeu) return;
            respondeu = true;
            if (idx === item.correta) {
                b.classList.add("correto");
                pontos += 10;
                elPontos.textContent = String(pontos);
                elFeedback.textContent = "Mandou bem! Resposta correta.";
            } else {
                b.classList.add("errado");
                elOpcoes.children[item.correta]?.classList.add("correto");
                elFeedback.textContent = "Quase — marquei a alternativa certa.";
            }
        });
        elOpcoes.appendChild(b);
    });
}

document.querySelector("#quiz-proxima")?.addEventListener("click", () => {
    indiceQuiz = (indiceQuiz + 1) % perguntas.length;
    renderQuiz();
});

renderQuiz();

// Gerador de mensagem para WhatsApp + botão de copiar
const formAgenda = document.querySelector("#form-agenda");
const previewMsg = document.querySelector("#preview-msg");
const btnCopiar = document.querySelector("#btn-copiar");

formAgenda?.addEventListener("submit", (e) => {
    e.preventDefault();
    const dados = new FormData(formAgenda);
    const texto = [
        "Olá! Quero agendar aula com a Aprimorar:",
        `• Nome: ${dados.get("nome")}`,
        `• Categoria: ${dados.get("categoria")}`,
        `• Cidade: ${dados.get("cidade")}`,
        `• Horário: ${dados.get("horario")}`
    ].join("\n");

    if (previewMsg) {
        previewMsg.hidden = false;
        previewMsg.textContent = texto;
    }
    if (btnCopiar) {
        btnCopiar.hidden = false;
    }

    const numero = "5586999999999"; // Troque pelo número real com DDI + DDD
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
    window.open(url, "_blank", "noopener,noreferrer");
});

btnCopiar?.addEventListener("click", async () => {
    if (!previewMsg?.textContent) return;
    await navigator.clipboard?.writeText(previewMsg.textContent);
    btnCopiar.textContent = "Copiado!";
    setTimeout(() => { btnCopiar.textContent = "Copiar mensagem"; }, 1800);
});