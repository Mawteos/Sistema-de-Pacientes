mostrarPacientes()

function pegarPacientes() {
    let pacientes = localStorage.getItem("pacientes")
    if (!pacientes) return []
    return JSON.parse(pacientes)
}

function salvarNoLocalStorage(pacientes) {
    localStorage.setItem("pacientes", JSON.stringify(pacientes))
}


function salvarPaciente() {
    let nome = document.getElementById("nome").value
    let idade = document.getElementById("idade").value
    let sintoma = document.getElementById("sintoma").value
    let gravidade = document.getElementById("gravidade").value
    let indice = document.getElementById("indice").value

    if (nome === "" || idade === "" || sintoma === "" || gravidade === "") {
        alert("Preencha todos os campos")
        return
    }

    let pacientes = pegarPacientes()

    let paciente = {
        nome,
        idade,
        sintoma,
        gravidade,
        dataHora: new Date().toLocaleString('pt-BR')
    }

    if (indice === "") {
        pacientes.push(paciente)
    } else {
        pacientes[indice] = paciente
        document.getElementById("indice").value = ""
    }

    salvarNoLocalStorage(pacientes)
    limparCampos()
    mostrarPacientes()
}


function ordenarPacientes() {
    let pacientes = pegarPacientes()

    const prioridade = {
        vermelho: 1,
        amarelo: 2,
        verde: 3
    }

    return pacientes.sort((a, b) => {
        let p = prioridade[a.gravidade] - prioridade[b.gravidade]
        if (p !== 0) return p
        return new Date(a.dataHora) - new Date(b.dataHora)
    })
}


function mostrarPacientes() {
    let pacientes = ordenarPacientes()
    let lista = document.getElementById("listarPacientes")

    lista.innerHTML = ""

    if (pacientes.length === 0) {
        lista.innerHTML = "<p>Nenhum paciente cadastrado.</p>"
        return
    }

    for (let i = 0; i < pacientes.length; i++) {
        lista.innerHTML += `
        <div class="paciente ${pacientes[i].gravidade}">
            <p><strong>Nome:</strong> ${pacientes[i].nome}</p>
            <p><strong>Idade:</strong> ${pacientes[i].idade}</p>
            <p><strong>Sintoma:</strong> ${pacientes[i].sintoma}</p>
            <p><strong>Data:</strong> ${pacientes[i].dataHora}</p>

            <button onclick="editarPaciente(${i})">Editar</button>
            <button onclick="removerPaciente(${i})">Remover</button>
        </div>
        `
    }
}


function editarPaciente(posicao) {
    let pacientes = pegarPacientes()

    document.getElementById("nome").value = pacientes[posicao].nome
    document.getElementById("idade").value = pacientes[posicao].idade
    document.getElementById("sintoma").value = pacientes[posicao].sintoma
    document.getElementById("gravidade").value = pacientes[posicao].gravidade
    document.getElementById("indice").value = posicao
}


function removerPaciente(posicao) {
    let pacientes = pegarPacientes()

    if (confirm("Deseja remover este paciente?")) {
        pacientes.splice(posicao, 1)
        salvarNoLocalStorage(pacientes)
        mostrarPacientes()
    }
}

function chamarPaciente() {
    let pacientes = ordenarPacientes()

    if (pacientes.length === 0) {
        alert("Nenhum paciente na fila")
        return
    }

    alert("Chamando: " + pacientes[0].nome)

    pacientes.splice(0, 1)

    salvarNoLocalStorage(pacientes)
    mostrarPacientes()
}


function limparFila() {
    if (confirm("Deseja limpar toda a fila?")) {
        localStorage.removeItem("pacientes")
        mostrarPacientes()
    }
}

function limparCampos() {
    document.getElementById("nome").value = ""
    document.getElementById("idade").value = ""
    document.getElementById("sintoma").value = ""
    document.getElementById("gravidade").value = ""
}