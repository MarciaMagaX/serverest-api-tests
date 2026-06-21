// cypress/support/commands.js

const { criarUsuario } = require('./factories/usuarioFactory');
const { login } = require('./services/authService');
const { cadastrarUsuario } = require('./services/usuariosService');

Cypress.Commands.add('getToken', () => {
  const usuario = criarUsuario();

  return cy.request('POST', '/usuarios', usuario)
    .then(() => login(usuario))
    .then((response) => {
      return response.body.authorization;
    });
});