const { listarUsuarios } = require('../../support/services/usuariosService');

describe('Funcionalidade: Gerenciar Usuários - Listar', () => {

  /**
   * Cenário: CT-USU-004 - Deve listar usuários cadastrados
   * Quando: o sistema requisita a listagem de usuários
   * Então: deve retornar status 200
   * E: a resposta deve conter 'quantidade' e 'usuarios'
   * E: 'usuarios' deve ser um array
   */
  it('CT-USU-004 - Quando requisita listagem de usuários | Então deve retornar lista com sucesso', () => {
    // When: requisita listar usuários
    listarUsuarios().then((response) => {
      // Then: validar sucesso da listagem
      expect(response.status).to.equal(200);
      expect(response.body).to.have.property('quantidade');
      expect(response.body).to.have.property('usuarios');
      expect(response.body.usuarios).to.be.an('array');
    });
  });

});