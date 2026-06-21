const { listarUsuarios } = require('../../support/services/usuariosService');

describe('Listar Usuários', () => {

  it('CT-USU-004 - Deve listar usuários cadastrados', () => {

    listarUsuarios().then((response) => {

      expect(response.status).to.equal(200);

      expect(response.body).to.have.property('quantidade');

      expect(response.body).to.have.property('usuarios');

      expect(response.body.usuarios).to.be.an('array');

    });

  });

});