// cypress/e2e/usuarios/buscarUsuario.cy.js

const { criarUsuario } = require('../../support/factories/usuarioFactory');
const { cadastrarUsuario, buscarUsuarioPorId } = require('../../support/services/usuariosService');

describe('Buscar Usuário por ID', () => {

  it('CT-USU-005 - Deve buscar um usuário por ID com sucesso', () => {
    const usuario = criarUsuario();

    cadastrarUsuario(usuario).then((responseCadastro) => {
      const idUsuario = responseCadastro.body._id;

      buscarUsuarioPorId(idUsuario).then((responseBusca) => {
        expect(responseBusca.status).to.equal(200);
        expect(responseBusca.body.nome).to.equal(usuario.nome);
        expect(responseBusca.body.email).to.equal(usuario.email);
        expect(responseBusca.body._id).to.equal(idUsuario);
      });
    });
  });

it('CT-USU-006 - Deve retornar erro ao buscar ID inexistente', () => {
    // Correção: Criamos um ID com exatamente 16 caracteres alfanuméricos,
    // garantindo que ele passe pela validação de formato da API.
    const idInexistente = '1234567890123456'; 

    buscarUsuarioPorId(idInexistente, false).then((response) => {
      expect(response.status).to.equal(400);
      
      // Como o ID agora tem o formato válido, a API vai tentar buscar no banco,
      // não vai encontrar, e retornará a mensagem correta na chave "message".
      expect(response.body.message).to.equal('Usuário não encontrado');
    });
  });

});