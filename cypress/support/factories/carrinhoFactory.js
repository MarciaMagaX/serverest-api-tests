function criarCarrinho(idProduto, quantidade = 1) {
  return {
    produtos: [
      {
        idProduto,
        quantidade
      }
    ]
  };
}

module.exports = {
  criarCarrinho
};