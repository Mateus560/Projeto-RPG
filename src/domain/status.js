import classes from "../../data/classes.js";

export function calcularStatusBase(dadosClasse, epeem, resistencia, influencia) {
    const progresso =
    Math.max(0, Math.floor(epeem / 5) - 1);
    
    const vidaMaxima =
    dadosClasse.vidaBase +
    resistencia +
    (
        progresso *
        (dadosClasse.progressao.vida + resistencia)
    );
    
    const peMaximo =
    dadosClasse.peBase +
    influencia +
    (
        progresso *
            (dadosClasse.progressao.pe + influencia)
        );

    const sanidadeMaxima =
        dadosClasse.sanidadeBase +
        (
            progresso *
            dadosClasse.progressao.sanidade
        );

    return {
        vida: vidaMaxima,
        pe: peMaximo,
        sanidade: sanidadeMaxima
    };
}

function calcularModificadoresTrilha(trilha, epeem) {
    const modificadores = {
        vida: 0,
        pe: 0,
        sanidade: 0
    };

    if (!trilha) return modificadores;

    trilha.poderes.forEach(poder => {
        // Ignora poderes que ainda não foram desbloqueados.
        if (epeem < poder.epeem) return;

        // Poderes sem modificadores não precisam ser processados.
        if (!poder.modificadores) return;

        poder.modificadores.forEach(modificador => {
            if (modificador.tipo === "por-epeem") {
                modificadores[modificador.recurso] +=
                    Math.floor(epeem / modificador.intervalo) *
                    modificador.valor;
            }
        });
    });

    return modificadores;
}

export function calcularStatus() {
    const classe = document.getElementById("classe")?.value;
    const nomeTrilha = document.getElementById("trilha")?.value;
    const epeem = Number(document.getElementById("epeem")?.value) || 0;

    const dadosClasse = classes[classe];
    if (!dadosClasse) return;

    const trilha = dadosClasse.trilhas[nomeTrilha];

    const modificadores = calcularModificadoresTrilha(
        trilha,
        epeem
    );

    const status = calcularStatusBase(
        dadosClasse,
        epeem,
        Number(document.getElementById("resistencia")?.value) || 0,
        Number(document.getElementById("influencia")?.value) || 0
    );

    status.vida += modificadores.vida;
    status.pe += modificadores.pe;
    status.sanidade += modificadores.sanidade;

    document.getElementById("vida-max").textContent = status.vida;
    document.getElementById("pe-max").textContent = status.pe;
    document.getElementById("sanidade-max").textContent = status.sanidade;

    for (const [recurso, maximo] of Object.entries(status)) {
        const campo = document.getElementById(`${recurso}-atual`);
        if (Number(campo.value) > maximo) campo.value = maximo;
    }
}
