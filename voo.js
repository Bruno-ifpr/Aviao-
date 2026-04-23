class Voo {
    constructor(codigo, origem, destino, capacidade) {

        // 🔴 Validações (lançando erros reais)
        if (codigo.trim() === "") {
            throw new Error("Todo voo precisa de um código!");
        }

        if (origem.trim() === "" || destino.trim() === "") {
            throw new Error("Origem e destino são obrigatórios!");
        }

        if (origem === destino) {
            throw new Error("Origem não pode ser igual ao destino!");
        }

        if (capacidade <= 0) {
            throw new Error("Capacidade deve ser maior que zero!");
        }

        // Dados válidos ✔️
        this.codigo = codigo;
        this.origem = origem;
        this.destino = destino;
        this.capacidade = capacidade;
    }
}

export default Voo;

