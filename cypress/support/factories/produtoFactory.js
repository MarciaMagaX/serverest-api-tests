const { faker } = require('@faker-js/faker');

function criarProduto() {
  return {
    nome: faker.commerce.productName(),
    preco: faker.number.int({ min: 1, max: 9999 }),
    descricao: faker.commerce.productDescription(),
    quantidade: faker.number.int({ min: 1, max: 100 })
  };
}

module.exports = {
  criarProduto
};