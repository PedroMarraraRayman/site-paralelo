function atualizarSaudacao() {
    const agora = new Date();
    const hora = agora.getHours();
    const minutos = agora.getMinutes().toString().padStart(2, '0');
    
    let saudacao = "";

    if (hora >= 5 && hora < 12) {
        saudacao = "Bom dia";
    } else if (hora >= 12 && hora < 18) {
        saudacao = "Boa tarde";
    } else {
        saudacao = "Boa noite";
    }

    const horaFormatada = `${hora.toString().padStart(2, '0')}:${minutos}`;
    
    // Altera o texto do elemento HTML com id "mensagem"
    document.getElementById("mensagem").textContent = `${saudacao}! Agora são ${horaFormatada}.`;
}

// Executa a função assim que a página carregar
atualizarSaudacao();

const fotoBebida = document.getElementById("foto-bebida")
const botoesBebida = document.querySelectorAll(".btn-rayman")

console.log(fotoBebida)
console.log(botoesBebida)

botoesBebida.forEach(function(botaoClicado) {
        botaoClicado.addEventListener("click", function() {
        console.log(botaoClicado)
        const novaFoto = botaoClicado.getAttribute("data-foto")
        const novaDescricao = botaoClicado.getAttribute("data-descricao")
        console.log(novaFoto)
        console.log(novaDescricao)

        fotoBebida.setAttribute("src", novaFoto) 
        fotoBebida.setAttribute("alt", novaDescricao)   

        botoesBebida.forEach(function (outroBotao){
            outroBotao.classList.remove("ativo")
        })
        
        botaoClicado.classList.add("ativo")
    }
)
})

const formTarefa = document.getElementById("form-tarefa")
const campoTarefa = document.getElementById("item-tarefa")
const listaTarefa = document.getElementById("lista-tarefa")
const totalTarefa = document.getElementById("total-tarefa")

function atualizarTotal(){
    const quantidade = listaTarefa.children.length

    if (quantidade === 0) {
        totalTarefa.textContent = "Sem nenhuma tarefa"
    } else {
        totalTarefa.textContent = "Tarefas adicionadas: " + quantidade
    }
}

formPedido.addEventListener("submit", function (event){
    event.preventDefault()

    const textoDigitado = campoItem.value
    if (textoDigitado === ""){
        campoItem.focus()
        return
    }

    const item = document.createElement("li")
    item.textContent = textoDigitado

    const botaoRemover = document.createElement("button")
    botaoRemover.type = "button"
    botaoRemover.className = "btn-remover"
    botaoRemover.innerHTML = '<i class="bi bi-x-lg"></i>'
    item.appendChild(botaoRemover)

    botaoRemover.addEventListener("click", function (){
        item.remove()
        atualizarTotal()
    })

    listaTarefa.appendChild(item)   

    campoItem.value = ""
    campoItem.focus()
    atualizarTotal();
})