let saldoTotal = 5000;

function adicionarDespesa() {
    // Pegando os elementos do HTML
    const inputNome = document.getElementById('nome-gasto');
    const inputValor = document.getElementById('valor-gasto');
    const textoSaldo = document.getElementById('saldo-exibicao');
    const card = document.getElementById('card-saldo');

    // Convertendo o valor para número
    const nome = inputNome.value;
    const valor = parseFloat(inputValor.value);

    // Validação simples
    if (nome === "" || isNaN(valor)) {
        alert("Preencha o nome e o valor corretamente!");
        return;
    }

    // Lógica: Subtrair o valor do saldo
    saldoTotal = saldoTotal - valor;

    // Atualizar o texto na tela (com 2 casas decimais)
    textoSaldo.innerText = `R$ ${saldoTotal.toFixed(2)}`;

    // Se o saldo for negativo, o card fica vermelho, se positivo, verde
    if (saldoTotal < 0) {
        card.style.background = "linear-gradient(135deg, #e74c3c, #c0392b)";
    } else {
        card.style.background = "linear-gradient(135deg, #2ecc71, #27ae60)";
    }

    // Limpar os campos para a próxima digitação
    inputNome.value = "";
    inputValor.value = "";
    
    console.log("Gasto adicionado: " + nome + " | Novo saldo: " + saldoTotal);
}