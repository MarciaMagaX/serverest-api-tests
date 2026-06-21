// cypress/e2e/usuarios/excluirUsuario.cy.js

const { criarUsuario } = require('../../support/factories/usuarioFactory');
const { cadastrarUsuario, excluirUsuario } = require('../../support/services/usuariosService');

describe('Excluir Usuário', () => {

  it('CT-USU-008 - Deve excluir um usuário com sucesso', () => {
    const usuario = criarUsuario();

    cadastrarUsuario(usuario).then((responseCadastro) => {
      const idUsuario = responseCadastro.body._id;

      excluirUsuario(idUsuario).then((responseExclusao) => {
        expect(responseExclusao.status).to.equal(200);
        expect(responseExclusao.body.message).to.equal('Registro excluído com sucesso');
      });
    });
  });

});