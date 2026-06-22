// cypress/e2e/usuarios/editarUsuario.cy.js

const { criarUsuario } = require('../../support/factories/usuarioFactory');
const { cadastrarUsuario, editarUsuario } = require('../../support/services/usuariosService');
const { faker } = require('@faker-js/faker');

describe('Funcionalidade: Gerenciar Usuários - Editar', () => {

  /**
   * Cenário: CT-USU-007 - Deve editar um usuário existente com sucesso
   * Dado: um usuário já cadastrado
   * Quando: edita o usuário com novos dados
   * Então: deve retornar status 200
   * E: a mensagem deve confirmar a alteração
   */
  it('CT-USU-007 - Dado um usuário cadastrado | Quando edita com novos dados | Então deve atualizar com sucesso', () => {
    // Given: um usuário já cadastrado
    const usuarioOriginal = criarUsuario();

    // When: cadastra o usuário
    cadastrarUsuario(usuarioOriginal).then((responseCadastro) => {
      const idUsuario = responseCadastro.body._id;
      
      // Dado: novos dados para edição
      const usuarioEditado = {
        nome: faker.person.fullName(),
        email: faker.internet.email().toLowerCase(),
        password: 'senha_nova',
        administrador: 'false'
      };

      // When: edita o usuário
      editarUsuario(idUsuario, usuarioEditado).then((responseEdicao) => {
        // Then: validar sucesso da edição
        expect(responseEdicao.status).to.equal(200);
        expect(responseEdicao.body.message).to.equal('Registro alterado com sucesso');
      });
    });
  });

});