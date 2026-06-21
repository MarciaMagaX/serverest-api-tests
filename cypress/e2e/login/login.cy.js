const { criarUsuario } = require('../../support/factories/usuarioFactory');

describe('Login', () => {

  it('CT-LOGIN-001 - Deve realizar login com sucesso', () => {

    const usuario = criarUsuario();

    // 1. cria usuário
    cy.request('POST', '/usuarios', usuario).then(() => {

      // 2. realiza login
      cy.request('POST', '/login', {
        email: usuario.email,
        password: usuario.password
      }).then((response) => {

        expect(response.status).to.equal(200);
        expect(response.body.message)
          .to.equal('Login realizado com sucesso');

        expect(response.body.authorization).to.exist;

      });

    });

  });


  it('CT-LOGIN-003 - Deve retornar token Bearer no formato correto', () => {
    cy.getToken().then((authorization) => {
      expect(authorization).to.be.a('string');
      expect(authorization).to.match(/^Bearer\s.+/);
    });
  });


  it('CT-LOGIN-002 - Não deve realizar login com credenciais inválidas', () => {

    cy.request({
      method: 'POST',
      url: '/login',
      failOnStatusCode: false,
      body: {
        email: 'invalido@qa.com',
        password: 'errado'
      }
    }).then((response) => {

      expect(response.status).to.equal(401);
      expect(response.body.message)
        .to.equal('Email e/ou senha inválidos');

    });

  });

});