import { obterTrilha } from "../ui/trilhas.js";
import { renderizarTrilha } from "../ui/cards-trilhas.js";
import { lerFichaSalva } from "../services/ficha-storage.js";

const listaTrilha = document.getElementById("lista-trilha");

const ficha = lerFichaSalva();

if (!ficha || !ficha.classe || !ficha.trilha) {
    listaTrilha.innerHTML = "<p>Nenhuma trilha selecionada.</p>";
} else {
    const trilha = obterTrilha(
        ficha.classe,
        ficha.trilha
    );

    if (!trilha) {
        listaTrilha.innerHTML = "<p>Trilha não encontrada.</p>";
    } else {
        renderizarTrilha(
            ficha.trilha,
            trilha,
            listaTrilha
        );
    }
}