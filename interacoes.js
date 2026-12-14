// =========================================
// INTERAÇÕES (heurísticas 1 e 3: estado visível + desfazer)
// =========================================

// Curtir / Descurtir
document.querySelectorAll(".curtir").forEach((botao) => {
    const icone = botao.querySelector("i");

    botao.addEventListener("click", () => {
        const curtido = botao.classList.toggle("curtido");
        botao.setAttribute("aria-pressed", curtido);
        botao.title = curtido ? "Descurtir" : "Curtir";
        icone.classList.toggle("fa-regular", !curtido);
        icone.classList.toggle("fa-solid", curtido);
    });
});

// Salvar / Remover dos salvos
document.querySelectorAll(".salvar").forEach((botao) => {
    const icone = botao.querySelector("i");

    botao.addEventListener("click", () => {
        const salvo = botao.classList.toggle("salvo");
        botao.setAttribute("aria-pressed", salvo);
        botao.title = salvo ? "Remover dos salvos" : "Salvar";
        icone.classList.toggle("fa-regular", !salvo);
        icone.classList.toggle("fa-solid", salvo);
    });
});

// Seguir ↔ Seguindo  |  Participar ↔ Participando
document
    .querySelectorAll(".item-sugestao button, .item-comunidade button")
    .forEach((botao) => {
        const textoOriginal = botao.textContent.trim();
        const textoAtivo = botao.closest(".item-sugestao") ? "Seguindo" : "Participando";

        botao.addEventListener("click", () => {
            const ativo = botao.classList.toggle("ativo");
            botao.textContent = ativo ? textoAtivo : textoOriginal;
        });
    });