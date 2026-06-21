// cypress/e2e/usuarios/editarUsuario.cy.js

const { criarUsuario } = require('../../support/factories/usuarioFactory');
const { cadastrarUsuario, editarUsuario } = require('../../support/services/usuariosService');
const { faker } = require('@faker-js/faker');

describe('Editar Usuário', () => {

  it('CT-USU-007 - Deve editar um usuário existente com sucesso', () => {
    const usuarioOriginal = criarUsuario();

    cadastrarUsuario(usuarioOriginal).then((responseCadastro) => {
      const idUsuario = responseCadastro.body._id;
      
      const usuarioEditado = {
        nome: faker.person.fullName(),
        email: faker.internet.email().toLowerCase(),
        password: 'senha_nova',
        administrador: 'false'
      };

      editarUsuario(idUsuario, usuarioEditado).then((responseEdicao) => {
        expect(responseEdicao.status).to.equal(200);
        expect(responseEdicao.body.message).to.equal('Registro alterado com sucesso');
      });
    });
  });

});