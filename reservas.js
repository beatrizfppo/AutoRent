const reservaPost = document.getElementById("reservaPost")
const apiURLReservas = "http://localhost:5190/api/Reservas";
const apiURLVeiculos = "http://localhost:5190/api/Veiculos";
const divCards = document.getElementById("cards")


async function buscarReservas() {
    
    try{
        const resposta = await fetch(apiURLReservas);
        if(!resposta.ok){
            throw new Error(`Erro HTTP: ${resposta.status}`);
        }
        const dados = await resposta.json();
        divCards.innerHTML = "";
        dados.forEach(dado => {
            //cricar elementos html para exibir dados
            let card = document.createElement("div");
            card.classList.add("card");
            card.innerHTML =     `<h2>${dado.nomeCliente}</h2>
                                <p>Data do Início: ${dado.dataInicio}</p>
                                <p>Data do fim: ${dado.dataFim}</p>
                                <p>Preço Total: ${dado.precoTotal}</p>`;
            divCards.appendChild(card);
        });
    } catch (error){
        console.log("Erro ao buscar os dados:", error);
    }
}

async function cadastrarReservas(event) {
    event.preventDefault();
    const nomeCliente = document.getElementById("nomeCliente").value;
    const dataInicio = document.getElementById("dataInicio").value;
    const dataFim = document.getElementById("dataFim").value;
    const veiculoId = document.getElementById("veiculoId").value;
    try{
        const resposta = await fetch(apiURLReservas, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                nomeCliente: nomeCliente,
                dataInicio: dataInicio,
                dataFim: dataFim,
                veiculoId: veiculoId,
            })
        });
        console.log("Resposta da API:", resposta);
        if(!resposta.ok){
            throw new Error ("Erro ao cadastrar a reserva");
        }
        const dados = await resposta.json();
        console.log("Reserva cadastrada com sucesso:", dados);
        reservaPost.reset();
        await buscarReservas();
    } catch(error){
        console.log("Erro ao cadastrar a reserva:", error);
    }
}

reservaPost.addEventListener("submit", cadastrarReservas);


buscarReservas();


// --- Lógica de preenchimento do Dropdown de Abrigos (GET)
async function carregarVeiculos() {
    try {
        const response = await fetch(apiURLVeiculos);
        if (!response.ok) throw new Error("Falha ao carregar veículos");

        const dados = await response.json();
        //Aqui vai o resto do código

        const SelectVeiculo = document.getElementById("veiculo");
        SelectVeiculo.innerHTML = "<option value = '' >Selecione um veículo </option>";
        dados.forEach((dado) => {
            const option = document.createElement("option");
            option.value = dado.id;
            option.textContent = `${dado.marca} - ${dado.modelo}`;
            SelectVeiculo.appendChild(option);
        });



    } catch (error){
        console.error(error);
    }
}

carregarVeiculos();