const { criarUsuario } = require('../../support/factories/usuarioFactory');
const { cadastrarUsuario } = require('../../support/services/usuariosService');

it('CT-USU-003 - Não deve permitir cadastro com email já existente', () => {

  const usuario = criarUsuario();

  // 1ª criação (sucesso)
  cadastrarUsuario(usuario).then((response1) => {

    expect(response1.status).to.equal(201);

    // 2ª tentativa (erro esperado)
    cadastrarUsuario(usuario, false).then((response2) => {

      expect(response2.status).to.equal(400);
      expect(response2.body.message)
        .to.equal('Este email já está sendo usado');

    });

  });

});