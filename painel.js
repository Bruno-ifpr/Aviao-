import Voo from './Voo.js';

// Pegando elementos do HTML
const btnRegistrar = document.getElementById("btnRegistrar");
const mensagemTela = document.getElementById("avisoSistema");

btnRegistrar.addEventListener("click", () => {

    // Pegando valores digitados
    const codigo = document.getElementById("codigo").value;
    const origem = document.getElementById("origem").value;
    const destino = document.getElementById("destino").value;
    const capacidade = Number(document.getElementById("capacidade").value);

    try {
        console.log("Tentando registrar voo...");

        // 🔥 Aqui pode explodir!
        const novoVoo = new Voo(codigo, origem, destino, capacidade);

        mensagemTela.innerText = "✅ Voo cadastrado com sucesso!";
        mensagemTela.style.color = "green";

        console.log(novoVoo);
    }
    catch (erro) {
        console.error("Erro capturado:", erro.message);

        mensagemTela.innerText = "❌ " + erro.message;
        mensagemTela.style.color = "red";
    }
    finally {
        console.log("Processo finalizado.");
    }
});