// cypress/e2e/usuarios/cadastrarUsuario.cy.js

const { criarUsuario } = require('../../support/factories/usuarioFactory');
const { cadastrarUsuario } = require('../../support/services/usuariosService');

describe('Cadastro de Usuários', () => {

  it('CT-USU-001 - Deve cadastrar um novo usuário com sucesso', () => {
    const usuario = criarUsuario();

    cadastrarUsuario(usuario).then((response) => {
      expect(response.status).to.equal(201);
      expect(response.body.message).to.equal('Cadastro realizado com sucesso');
      expect(response.body).to.have.property('_id');
    });
  });

  it('CT-USU-002 - Não deve permitir cadastro sem preencher campos obrigatórios', () => {
    const usuarioVazio = {
      nome: "",
      email: "",
      password: "",
      administrador: ""
    };

    cadastrarUsuario(usuarioVazio, false).then((response) => {
      expect(response.status).to.equal(400);
      expect(response.body.nome).to.equal('nome não pode ficar em branco');
      expect(response.body.email).to.equal('email não pode ficar em branco');
      expect(response.body.password).to.equal('password não pode ficar em branco');
      expect(response.body.administrador).to.equal("administrador deve ser 'true' ou 'false'");
    });
  });

  it('CT-USU-003 - Não deve permitir cadastro com email já existente', () => {
    const usuario = criarUsuario();

    // 1ª criação (sucesso)
    cadastrarUsuario(usuario).then((response1) => {
      expect(response1.status).to.equal(201);

      // Respiro para o banco de dados do ServeRest processar a gravação
      cy.wait(300); 

      // 2ª tentativa (erro esperado)
      cadastrarUsuario(usuario, false).then((response2) => {
        expect(response2.status).to.equal(400);
        expect(response2.body.message).to.equal('Este email já está sendo usado');
      });
    });
  });

});