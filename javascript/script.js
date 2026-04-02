const botoesAdicionar = document.querySelectorAll('.btnAdicionar');
const listaPedido = document.getElementById('lista-pedido');
const totalElemento = document.getElementById('total');

let total = 0;

botoesAdicionar.forEach((botao) => {
    botao.addEventListener("click", () => {
        
        const produto = botao.parentElement;

        
        const nome = produto.querySelector("h2").textContent;

        
        const preco = parseFloat(produto.querySelector('.preco').textContent.replace("R$", "").replace(",", "."));

        
        const itemPedido = document.createElement('li');
        itemPedido.textContent = `${nome} - R$ ${preco.toFixed(2).replace(".", ",")}`;

        
        listaPedido.appendChild(itemPedido);

       
        total += preco;

        
        totalElemento.textContent = `Total: R$ ${total.toFixed(2).replace(".", ",")}`;
    });
});

const botaoFinalizarPedido = document.getElementById('finalizar-pedido');

botaoFinalizarPedido.addEventListener("click", () => {
    alert("Pedido finalizado: " + totalElemento.textContent);
    listaPedido.innerHTML = "";
    total = 0;
    totalElemento.textContent = `Total: R$ ${total.toFixed(2).replace(".", ",")}`;
});