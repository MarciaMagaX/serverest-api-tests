function listarProdutos() {
  return cy.request({
    method: 'GET',
    url: '/produtos'
  });
}

function cadastrarProduto(body, authorization, failOnStatusCode = true) {
  return cy.request({
    method: 'POST',
    url: '/produtos',
    body,
    headers: {
      Authorization: authorization
    },
    failOnStatusCode
  });
}

function buscarProdutoPorId(id) {
  return cy.request({
    method: 'GET',
    url: `/produtos/${id}`
  });
}

function editarProduto(id, body, authorization, failOnStatusCode = true) {
  return cy.request({
    method: 'PUT',
    url: `/produtos/${id}`,
    body,
    headers: {
      Authorization: authorization
    },
    failOnStatusCode
  });
}

function excluirProduto(id, authorization, failOnStatusCode = true) {
  return cy.request({
    method: 'DELETE',
    url: `/produtos/${id}`,
    headers: {
      Authorization: authorization
    },
    failOnStatusCode
  });
}

module.exports = {
  listarProdutos,
  cadastrarProduto,
  buscarProdutoPorId,
  editarProduto,
  excluirProduto
};