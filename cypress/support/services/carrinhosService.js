function listarCarrinhos() {
  return cy.request({
    method: 'GET',
    url: '/carrinhos'
  });
}

function cadastrarCarrinho(body, authorization, failOnStatusCode = true) {
  return cy.request({
    method: 'POST',
    url: '/carrinhos',
    body,
    headers: {
      Authorization: authorization
    },
    failOnStatusCode
  });
}

function buscarCarrinhoPorId(id) {
  return cy.request({
    method: 'GET',
    url: `/carrinhos/${id}`
  });
}

function concluirCompra(authorization, failOnStatusCode = true) {
  return cy.request({
    method: 'DELETE',
    url: '/carrinhos/concluir-compra',
    headers: {
      Authorization: authorization
    },
    failOnStatusCode
  });
}

function cancelarCompra(authorization, failOnStatusCode = true) {
  return cy.request({
    method: 'DELETE',
    url: '/carrinhos/cancelar-compra',
    headers: {
      Authorization: authorization
    },
    failOnStatusCode
  });
}

module.exports = {
  listarCarrinhos,
  cadastrarCarrinho,
  buscarCarrinhoPorId,
  concluirCompra,
  cancelarCompra
};