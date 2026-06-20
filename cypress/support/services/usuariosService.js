function cadastrarUsuario(body, failOnStatusCode = true) {
  return cy.request({
    method: 'POST',
    url: '/usuarios',
    body,
    failOnStatusCode
  });
}

module.exports = {
  cadastrarUsuario
};