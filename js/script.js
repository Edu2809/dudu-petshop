// Mostra o horário atual na página
function atualizarRelogio() {

    const agora = new Date();

    const horario = agora.toLocaleTimeString("pt-BR");

    const elemento = document.getElementById("relogio");

    if (elemento) {
        elemento.textContent = "Horário atual: " + horario;
    }
}

// Atualiza o relógio a cada segundo
setInterval(atualizarRelogio, 1000);

// Executa imediatamente ao abrir a página
atualizarRelogio();


// Verifica o formulário de agendamento
function confirmarAgendamento() {

    alert("Agendamento realizado com sucesso!");

}