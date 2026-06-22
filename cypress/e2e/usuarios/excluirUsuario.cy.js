// cypress/e2e/usuarios/excluirUsuario.cy.js

const { criarUsuario } = require('../../support/factories/usuarioFactory');
const { cadastrarUsuario, excluirUsuario } = require('../../support/services/usuariosService');

describe('Funcionalidade: Gerenciar Usuários - Excluir', () => {

  /**
   * Cenário: CT-USU-008 - Deve excluir um usuário com sucesso
   * Dado: um usuário já cadastrado
   * Quando: exclui o usuário
   * Então: deve retornar status 200
   * E: a mensagem deve confirmar a exclusão
   */
  it('CT-USU-008 - Dado um usuário cadastrado | Quando exclui o usuário | Então deve remover com sucesso', () => {
    // Given: um novo usuário
    const usuario = criarUsuario();

    // When: cadastra o usuário
    cadastrarUsuario(usuario).then((responseCadastro) => {
      const idUsuario = responseCadastro.body._id;

      // When: exclui o usuário
      excluirUsuario(idUsuario).then((responseExclusao) => {
        // Then: validar sucesso da exclusão
        expect(responseExclusao.status).to.equal(200);
        expect(responseExclusao.body.message).to.equal('Registro excluído com sucesso');
      });
    });
  });

});