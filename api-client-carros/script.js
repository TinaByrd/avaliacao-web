const API_URL = "https://69318a2611a8738467cf5e8c.mockapi.io/api/v1/carros";

// LISTAR
async function listarCarros() {
    const resposta = await fetch(API_URL);
    const dados = await resposta.json();

    const tabela = document.getElementById("lista-carros");

    dados.forEach(carro => {
        tabela.innerHTML += `
            <tr>
                <td>${carro.id}</td>
                <td>${carro.marca}</td>
                <td>${carro.portas}</td>
                <td><button onclick="excluirCarro(${carro.id})">Excluir</button></td>
            </tr>
        `;
    });
}

// CADASTRAR
async function cadastrarCarro(event) {
    event.preventDefault();

    const marca = document.getElementById("marca").value;
    const portas = document.getElementById("portas").value;

    await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            marca: marca,
            portas: portas
        })
    });

    alert("Carro cadastrado!");
    window.location.href = "lista.html";
}

// EXCLUIR
async function excluirCarro(id) {
    await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    alert("Carro excluído!");
    window.location.reload();
}

// EVENTOS AUTOMÁTICOS
if (window.location.pathname.includes("lista")) {
    listarCarros();
}

if (window.location.pathname.includes("cadastro")) {
    document.getElementById("form-carro").addEventListener("submit", cadastrarCarro);
}
