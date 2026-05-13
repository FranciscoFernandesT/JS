let IdProduto = 1;
let produtos = [];
const programa = 1;

function adicionar(nome, preco, qtd, categoria) {
    if (preco < 0) return;
    const NovoProduto ={
        id: IdProduto++,
        nome,
        preco,
        qtd,
        categoria
     }
     produtos.push(NovoProduto)
}

function listar() {
    console.table(produtos);
}




function catalogo() {
    const itens = document.getElementById('catalogue');

    produtos.forEach(produto => {
        const card = document.createElement('div');
        card.className = 'produto-card';
        card.dataset.id = produto.id;

        card.innerHTML = `
        <h3>${produto.nome}</h3>
        <p class="preco">R$ ${produto.preco.toFixed(2)}</p>
        <p class="estoque">Estoque: ${produto.qtd}</p>
        `;


        document.body.appendChild(card);
    })
}








adicionar('jundair', 190, 3, 'qualquer coisa')
adicionar('judá', 190, 3, 'qualquer coisa')

console.log('produto criado')

listar();


function buscarPorNome(nome) {

    if (nome){
        produtos.forEach(produtos => {
        if (produtos.nome == nome) {
            console.log('produto comprado')
        }
        });
    }
}

buscarPorNome('jundair');

catalogo();