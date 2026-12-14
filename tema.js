// =========================================
// SELETOR DE TEMA (paleta de cores)
// Temas disponíveis: "roxo", "claro", "laranja"
// Para criar um novo: adicione o bloco [data-tema="nome"] no CSS
// e coloque o nome na lista abaixo.
// =========================================

const TEMAS = ["roxo", "claro", "laranja"];
const TEMA_PADRAO = "roxo";

// 1) Aplica o tema salvo ANTES da página aparecer (evita piscar)
function lerTemaSalvo() {
    try {
        const salvo = localStorage.getItem("tema");
        return TEMAS.includes(salvo) ? salvo : TEMA_PADRAO;
    } catch (erro) {
        return TEMA_PADRAO;
    }
}

function aplicarTema(tema) {
    document.documentElement.setAttribute("data-tema", tema);
    try {
        localStorage.setItem("tema", tema);
    } catch (erro) {
        // se o navegador bloquear o armazenamento, o tema só vale nesta visita
    }

    // marca a opção atual no menu
    document.querySelectorAll(".menu-tema button").forEach((botao) => {
        botao.classList.toggle("atual", botao.dataset.tema === tema);
    });
}

aplicarTema(lerTemaSalvo());

// 2) Liga o botão e o menu quando o HTML terminar de carregar
document.addEventListener("DOMContentLoaded", () => {
    const botao = document.getElementById("botaoTema");
    const menu = document.getElementById("menuTema");

    if (!botao || !menu) return;

    aplicarTema(lerTemaSalvo()); // atualiza a marcação do menu

    // abre/fecha o menu
    botao.addEventListener("click", (evento) => {
        evento.stopPropagation();
        menu.classList.toggle("aberto");
    });

    // escolhe um tema
    menu.querySelectorAll("button").forEach((opcao) => {
        opcao.addEventListener("click", () => {
            aplicarTema(opcao.dataset.tema);
            menu.classList.remove("aberto");
        });
    });

    // fecha ao clicar fora
    document.addEventListener("click", () => {
        menu.classList.remove("aberto");
    });
});
