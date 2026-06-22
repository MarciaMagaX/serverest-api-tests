const { criarUsuario } = require('../../support/factories/usuarioFactory');

describe('Funcionalidade: Login', () => {

  /**
   * Cenário: CT-LOGIN-001 - Deve realizar login com sucesso
   * Dado: um novo usuário foi criado
   * E: o usuário foi cadastrado no sistema
   * Quando: o usuário realiza login com credenciais válidas
   * Então: o status da resposta deve ser 200
   * E: a mensagem deve ser "Login realizado com sucesso"
   * E: deve receber um token de autorização
   */
  it('CT-LOGIN-001 - Dado um novo usuário | Quando realiza login com credenciais válidas | Então deve fazer login com sucesso', () => {
    // Given: um novo usuário foi criado
    const usuario = criarUsuario();

    // When: o usuário é cadastrado e realiza login
    cy.request('POST', '/usuarios', usuario).then(() => {
      cy.request('POST', '/login', {
        email: usuario.email,
        password: usuario.password
      }).then((response) => {
        // Then: validar sucesso do login
        expect(response.status).to.equal(200);
        expect(response.body.message)
          .to.equal('Login realizado com sucesso');
        expect(response.body.authorization).to.exist;
      });
    });
  });


  /**
   * Cenário: CT-LOGIN-002 - Não deve realizar login com credenciais inválidas
   * Dado: credenciais inválidas
   * Quando: o usuário tenta fazer login
   * Então: deve retornar erro 401
   * E: a mensagem deve indicar credenciais inválidas
   */
  it('CT-LOGIN-002 - Quando o usuário tenta login com credenciais inválidas | Então deve retornar erro 401', () => {
    // Given: credenciais inválidas
    const credenciaisInvalidas = {
      email: 'invalido@qa.com',
      password: 'errado'
    };

    // When: tenta fazer login com credenciais inválidas
    cy.request({
      method: 'POST',
      url: '/login',
      failOnStatusCode: false,
      body: credenciaisInvalidas
    }).then((response) => {
      // Then: validar erro
      expect(response.status).to.equal(401);
      expect(response.body.message)
        .to.equal('Email e/ou senha inválidos');
    });
  });

});