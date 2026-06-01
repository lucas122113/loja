const produtosDiv = document.getElementById("produtos");
const listaCarrinho = document.getElementById("listaCarrinho");

let carrinho = [];

// Esconde produtos e carrinho antes do login
document.querySelector(".carrinho").style.display = "none";
produtosDiv.style.display = "none";

function fazerLogin() {

    let usuarioDigitado = document.getElementById("usuario").value;
    let senhaDigitada = document.getElementById("senha").value;

    fetch("https://fakestoreapi.com/users/1")

    .then(response => response.json())

    .then(user => {

        let usuarioAPI = user.username;
        let senhaAPI = user.password;

        if (usuarioDigitado === usuarioAPI && senhaDigitada === senhaAPI) {

            alert("Login realizado com sucesso!");

            // Esconde tela de login
            document.getElementById("telaLogin").style.display = "none";

            // Mostra carrinho e produtos
            document.querySelector(".carrinho").style.display = "block";
            produtosDiv.style.display = "flex";

            carregarProdutos();

        } else {

            alert("Usuário ou senha incorretos!");

        }

    })

    .catch(erro => {

        console.log("Erro no login:", erro);

    });
}

function carregarProdutos() {

    fetch("https://fakestoreapi.com/products")

    .then(resposta => resposta.json())

    .then(produtos => {

        produtosDiv.innerHTML = produtos.map(produto => `

            <div class="card">

                <img src="${produto.image}" alt="${produto.title}">

                <h3>${produto.title}</h3>

                <p>R$ ${produto.price}</p>

                <p>${produto.category}</p>

                <button onclick="adicionarCarrinho('${produto.title}')">
                    Adicionar ao carrinho
                </button>

            </div>

        `).join("");

    })

    .catch(erro => {

        console.log("Erro ao consumir API:", erro);

    });
}

function adicionarCarrinho(nomeProduto) {

    carrinho.push(nomeProduto);

    atualizarCarrinho();
}

function removerCarrinho(index) {

    carrinho.splice(index, 1);

    atualizarCarrinho();
}

function atualizarCarrinho() {

    listaCarrinho.innerHTML = "";

    carrinho.forEach((produto, index) => {

        listaCarrinho.innerHTML += `

            <li>

                ${produto}

                <button onclick="removerCarrinho(${index})">
                    Excluir
                </button>

            </li>

        `;

    });
}

function finalizarCompra() {

    if (carrinho.length === 0) {

        alert("Seu carrinho está vazio!");

    } else {

        alert("Compra finalizada!");

        carrinho = [];

        atualizarCarrinho();
    }
}