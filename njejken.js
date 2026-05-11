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

adicionar('jundair', 190, 3, 'qualquer coisa')
adicionar('judá', 190, 3, 'qualquer coisa')

console.log('produto criado')
let listar = 1
if (listar == 1) {
    console.table(produtos,['nome','preco','qtd','categoria'])
}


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