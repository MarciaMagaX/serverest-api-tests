const { criarUsuario } = require('../../support/factories/usuarioFactory');
const { criarProduto } = require('../../support/factories/produtoFactory');
const {
  listarProdutos,
  cadastrarProduto,
  buscarProdutoPorId,
  editarProduto,
  excluirProduto
} = require('../../support/services/produtosService');

describe('Produtos - CRUD', () => {
  let authorization;

  before(() => {
    cy.getToken().then((token) => {
      authorization = token;
    });
  });

  it('CT-PROD-001 - Deve listar produtos cadastrados', () => {
    listarProdutos().then((response) => {
      expect(response.status).to.equal(200);
      expect(response.body).to.have.property('quantidade');
      expect(response.body).to.have.property('produtos');
      expect(response.body.produtos).to.be.an('array');
    });
  });

  it('CT-PROD-002 - Deve cadastrar um novo produto com sucesso', () => {
    const produto = criarProduto();

    cadastrarProduto(produto, authorization).then((response) => {
      expect(response.status).to.equal(201);
      expect(response.body.message).to.equal('Cadastro realizado com sucesso');
      expect(response.body).to.have.property('_id');
      cy.wrap(response.body._id).as('produtoId');
    });
  });

  it('CT-PROD-003 - Deve buscar produto por ID com sucesso', function () {
    const produto = criarProduto();

    cadastrarProduto(produto, authorization).then((responseCadastro) => {
      const idProduto = responseCadastro.body._id;
      buscarProdutoPorId(idProduto).then((responseBusca) => {
        expect(responseBusca.status).to.equal(200);
        expect(responseBusca.body.nome).to.equal(produto.nome);
        expect(responseBusca.body.preco).to.equal(produto.preco);
        expect(responseBusca.body.descricao).to.equal(produto.descricao);
        expect(responseBusca.body.quantidade).to.equal(produto.quantidade);
      });
    });
  });

  it('CT-PROD-004 - Deve editar um produto existente com sucesso', () => {
    const produto = criarProduto();

    cadastrarProduto(produto, authorization).then((responseCadastro) => {
      const idProduto = responseCadastro.body._id;
      const produtoEditado = criarProduto();

      editarProduto(idProduto, produtoEditado, authorization).then((responseEdicao) => {
        expect(responseEdicao.status).to.equal(200);
        expect(responseEdicao.body.message).to.equal('Registro alterado com sucesso');
      });
    });
  });

  it('CT-PROD-005 - Deve excluir um produto existente com sucesso', () => {
    const produto = criarProduto();

    cadastrarProduto(produto, authorization).then((responseCadastro) => {
      const idProduto = responseCadastro.body._id;
      excluirProduto(idProduto, authorization).then((responseExclusao) => {
        expect(responseExclusao.status).to.equal(200);
        expect(responseExclusao.body.message).to.equal('Registro excluído com sucesso');
      });
    });
  });
});