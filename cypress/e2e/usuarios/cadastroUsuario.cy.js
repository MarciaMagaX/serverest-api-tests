// cypress/e2e/usuarios/cadastrarUsuario.cy.js

const { criarUsuario } = require('../../support/factories/usuarioFactory');
const { cadastrarUsuario } = require('../../support/services/usuariosService');

describe('Funcionalidade: Gerenciar Usuários - Cadastro', () => {

  /**
   * Cenário: CT-USU-001 - Deve cadastrar um novo usuário com sucesso
   * Dado: um novo usuário com dados válidos
   * Quando: o usuário é cadastrado no sistema
   * Então: o status deve ser 201
   * E: a mensagem deve confirmar o cadastro
   * E: um ID deve ser gerado
   */
  it('CT-USU-001 - Dado um novo usuário com dados válidos | Quando cadastra | Então deve ser criado com sucesso', () => {
    // Given: um novo usuário com dados válidos
    const usuario = criarUsuario();

    // When: o usuário é cadastrado
    cadastrarUsuario(usuario).then((response) => {
      // Then: validar sucesso do cadastro
      expect(response.status).to.equal(201);
      expect(response.body.message).to.equal('Cadastro realizado com sucesso');
      expect(response.body).to.have.property('_id');
    });
  });

  /**
   * Cenário: CT-USU-002 - Não deve permitir cadastro sem campos obrigatórios
   * Dado: um usuário com campos obrigatórios vazios
   * Quando: o sistema tenta cadastrar
   * Então: deve retornar erro 400
   * E: deve listar todos os campos obrigatórios não preenchidos
   */
  it('CT-USU-002 - Dado um usuário com campos vazios | Quando tenta cadastrar | Então deve retornar erro de validação', () => {
    // Given: um usuário com campos obrigatórios vazios
    const usuarioVazio = {
      nome: "",
      email: "",
      password: "",
      administrador: ""
    };

    // When: tenta cadastrar usuário com campos vazios
    cadastrarUsuario(usuarioVazio, false).then((response) => {
      // Then: validar erros de validação
      expect(response.status).to.equal(400);
      expect(response.body.nome).to.equal('nome não pode ficar em branco');
      expect(response.body.email).to.equal('email não pode ficar em branco');
      expect(response.body.password).to.equal('password não pode ficar em branco');
      expect(response.body.administrador).to.equal("administrador deve ser 'true' ou 'false'");
    });
  });

  /**
   * Cenário: CT-USU-003 - Não deve permitir cadastro com email já existente
   * Dado: um usuário já cadastrado
   * Quando: tenta cadastrar outro com o mesmo email
   * Então: deve retornar erro 400
   * E: a mensagem deve indicar email duplicado
   */
  it('CT-USU-003 - Dado um usuário já cadastrado | Quando tenta cadastrar outro com mesmo email | Então deve retornar erro de email duplicado', () => {
    // Given: um usuário
    const usuario = criarUsuario();

    // When: primeira criação (sucesso)
    cadastrarUsuario(usuario).then((response1) => {
      expect(response1.status).to.equal(201);

      // Respiro para o banco de dados do ServeRest processar a gravação
      cy.wait(300); 

      // When: segunda tentativa com mesmo email
      cadastrarUsuario(usuario, false).then((response2) => {
        // Then: validar erro de email duplicado
        expect(response2.status).to.equal(400);
        expect(response2.body.message).to.equal('Este email já está sendo usado');
      });
    });
  });

});