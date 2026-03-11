// Uso de const para elementos do DOM e configurações que não mudam
const veiculoPost = document.getElementById("veiculoPost");
const reservaPost = document.getElementById("reservaPost")
const apiURL = "http://localhost:5190/api/Veiculos";
const apiURLReservas = "http://localhost:5190/api/Reservas";
const divCards = document.getElementById("cards")

async function buscarVeiculos() {
    
    try{
        const resposta = await fetch(apiURL);
        if(!resposta.ok){
            throw new Error(`Erro HTTP: ${resposta.status}`);
        }
        const dados = await resposta.json();
        divCards.innerHTML = "";
        dados.forEach(dado => {
            //cricar elementos html para exibir dados
            let card = document.createElement("div");
            card.classList.add("card");
            card.innerHTML =     `<h2>${dado.modelo}</h2>
                                <p>Marca: ${dado.marca}</p>
                                <p>Ano: ${dado.ano}</p>`;
            divCards.appendChild(card);
        });
    } catch (error){
        console.log("Erro ao buscar os dados:", error);
    }
}

async function cadastrarVeiculo(event) {
    event.preventDefault();
    const placa = document.getElementById("placa").value;
    const marca = document.getElementById("marca").value;
    const modelo = document.getElementById("modelo").value;
    const ano = document.getElementById("ano").value;
    const precoAquisicao = document.getElementById("precoAquisicao").value;
    const manutencaoTrue = document.getElementById("manutencaoTrue").value;
    const manutencaoFalse = document.getElementById("manutencaoFalse").value;
    try{
        const resposta = await fetch(apiURL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                placa: placa,
                marca: marca,
                modelo: modelo,
                ano: ano,
                precoAquisicao: precoAquisicao,
                manutencaoTrue: manutencaoTrue,
                manutencaoFalse: manutencaoFalse
            })
        });
        console.log("Resposta da API:", resposta);
        if(!resposta.ok){
            throw new Error ("Erro ao cadastrar o veículo");
        }
        const dados = await resposta.json();
        console.log("Veiculo cadastrado com sucesso:", dados);
        veiculoPost.reset();
        await buscarVeiculos();
    } catch(error){
        console.log("Erro ao cadastrar o veículo:", error);
    }
}

veiculoPost.addEventListener("submit", cadastrarVeiculo);



buscarVeiculos();