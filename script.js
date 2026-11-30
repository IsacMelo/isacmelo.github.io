// Os serviços ficam em um array de objetos (igual ao array de compras do seu caixa)
let servicos = [
    { titulo: "Identidade da marca", descricao: "Formulação de identidade visual e estética para a marca." },
    { titulo: "Artes para redes sociais", descricao: "Feed e stories com identidade consistente." },
    { titulo: "Vídeos publicitários", descricao: "Vídeos animados e feitos com IA para apresentar o serviço/produto." },
    { titulo: "Design de sites", descricao: "Criação de sites completos para organizar seu negócio." },
]

function mostrarServicos() {
    let lista = document.getElementById("lista-servicos")
    lista.innerHTML = ""

    for (let i = 0; i < servicos.length; i++) {
        let cartao = document.createElement("div")
        cartao.className = "servico"

        let numero = document.createElement("div")
        numero.className = "num"
        // padStart(2, "0") completa com zero à esquerda: "1" vira "01"
        numero.textContent = String(i + 1).padStart(2, "0")

        let titulo = document.createElement("h3")
        titulo.textContent = servicos[i].titulo

        let descricao = document.createElement("p")
        descricao.textContent = servicos[i].descricao

        cartao.appendChild(numero)
        cartao.appendChild(titulo)
        cartao.appendChild(descricao)
        lista.appendChild(cartao)
    }
}

// O ano do rodapé se atualiza sozinho
document.getElementById("ano").textContent = new Date().getFullYear()

mostrarServicos()
