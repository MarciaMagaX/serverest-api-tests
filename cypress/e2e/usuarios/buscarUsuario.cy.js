// cypress/e2e/usuarios/buscarUsuario.cy.js

const { criarUsuario } = require('../../support/factories/usuarioFactory');
const { cadastrarUsuario, buscarUsuarioPorId } = require('../../support/services/usuariosService');

describe('Funcionalidade: Gerenciar Usuários - Buscar', () => {

  /**
   * Cenário: CT-USU-005 - Deve buscar um usuário por ID com sucesso
   * Dado: um usuário já cadastrado
   * Quando: busca o usuário pelo ID
   * Então: deve retornar status 200
   * E: os dados devem corresponder aos cadastrados
   */
  it('CT-USU-005 - Dado um usuário cadastrado | Quando busca por ID | Então deve retornar os dados corretos', () => {
    // Given: um novo usuário
    const usuario = criarUsuario();

    // When: cadastra o usuário
    cadastrarUsuario(usuario).then((responseCadastro) => {
      const idUsuario = responseCadastro.body._id;

      // When: busca o usuário pelo ID
      buscarUsuarioPorId(idUsuario).then((responseBusca) => {
        // Then: validar sucesso e dados corretos
        expect(responseBusca.status).to.equal(200);
        expect(responseBusca.body.nome).to.equal(usuario.nome);
        expect(responseBusca.body.email).to.equal(usuario.email);
        expect(responseBusca.body._id).to.equal(idUsuario);
      });
    });
  });

  /**
   * Cenário: CT-USU-006 - Deve retornar erro ao buscar ID inexistente
   * Quando: busca um usuário com ID que não existe
   * Então: deve retornar status 400
   * E: a mensagem deve indicar usuário não encontrado
   */
  it('CT-USU-006 - Quando busca um usuário com ID inexistente | Então deve retornar erro de não encontrado', () => {
    // Given: um ID que não existe no sistema
    const idInexistente = '1234567890123456'; 

    // When: tenta buscar o usuário inexistente
    buscarUsuarioPorId(idInexistente, false).then((response) => {
      // Then: validar erro
      expect(response.status).to.equal(400);
      expect(response.body.message).to.equal('Usuário não encontrado');
    });
  });

});