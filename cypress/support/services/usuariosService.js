// cypress/support/services/usuariosService.js

function cadastrarUsuario(body, failOnStatusCode = true) {
  return cy.request({
    method: 'POST',
    url: '/usuarios',
    body,
    failOnStatusCode
  });
}

function listarUsuarios() {
  return cy.request({
    method: 'GET',
    url: '/usuarios'
  });
}

function buscarUsuarioPorId(id, failOnStatusCode = true) {
  return cy.request({
    method: 'GET',
    url: `/usuarios/${id}`,
    failOnStatusCode
  });
}

function editarUsuario(id, body, failOnStatusCode = true) {
  return cy.request({
    method: 'PUT',
    url: `/usuarios/${id}`,
    body,
    failOnStatusCode
  });
}

function excluirUsuario(id, failOnStatusCode = true) {
  return cy.request({
    method: 'DELETE',
    url: `/usuarios/${id}`,
    failOnStatusCode
  });
}

module.exports = {
  cadastrarUsuario,
  listarUsuarios,
  buscarUsuarioPorId,
  editarUsuario,
  excluirUsuario
};