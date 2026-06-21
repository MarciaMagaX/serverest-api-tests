const { criarUsuario } = require('../../support/factories/usuarioFactory');
const { criarProduto } = require('../../support/factories/produtoFactory');
const { criarCarrinho } = require('../../support/factories/carrinhoFactory');
const {
  listarCarrinhos,
  cadastrarCarrinho,
  buscarCarrinhoPorId,
  concluirCompra,
  cancelarCompra
} = require('../../support/services/carrinhosService');
const { cadastrarProduto } = require('../../support/services/produtosService');

describe('Carrinhos', () => {
  let authorization;
  let produtoId;

  beforeEach(() => {
    return cy.getToken().then((token) => {
      authorization = token;
      const produto = criarProduto();
      return cadastrarProduto(produto, authorization).then((response) => {
        produtoId = response.body._id;
      });
    });
  });

  it('CT-CARR-001 - Deve listar carrinhos cadastrados', () => {
    listarCarrinhos().then((response) => {
      expect(response.status).to.equal(200);
      expect(response.body).to.have.property('quantidade');
      expect(response.body).to.have.property('carrinhos');
      expect(response.body.carrinhos).to.be.an('array');
    });
  });

  it('CT-CARR-002 - Deve cadastrar carrinho com produto', () => {
    const carrinho = {
      produtos: [
        {
          idProduto: produtoId,
          quantidade: 1
        }
      ]
    };

    cadastrarCarrinho(carrinho, authorization).then((response) => {
      expect(response.status).to.equal(201);
      expect(response.body.message).to.equal('Cadastro realizado com sucesso');
      expect(response.body).to.have.property('_id');
      cy.wrap(response.body._id).as('carrinhoId');
    });
  });

  it('CT-CARR-003 - Deve buscar carrinho por ID', function () {
    const carrinho = {
      produtos: [
        {
          idProduto: produtoId,
          quantidade: 1
        }
      ]
    };

    cadastrarCarrinho(carrinho, authorization).then((responseCadastro) => {
      const idCarrinho = responseCadastro.body._id;

      buscarCarrinhoPorId(idCarrinho).then((responseBusca) => {
        expect(responseBusca.status).to.equal(200);
        expect(responseBusca.body).to.have.property('produtos');
        expect(responseBusca.body.produtos[0].idProduto).to.equal(produtoId);
        expect(responseBusca.body.produtos[0].quantidade).to.equal(1);
      });
    });
  });

  it('CT-CARR-004 - Deve concluir compra e excluir carrinho', () => {
    const carrinho = {
      produtos: [
        {
          idProduto: produtoId,
          quantidade: 1
        }
      ]
    };

    cadastrarCarrinho(carrinho, authorization).then(() => {
      concluirCompra(authorization).then((response) => {
        expect(response.status).to.equal(200);
        expect(response.body.message).to.include('Registro excluído com sucesso');
      });
    });
  });

  it('CT-CARR-005 - Deve cancelar compra e retornar produtos ao estoque', () => {
    const carrinho = {
      produtos: [
        {
          idProduto: produtoId,
          quantidade: 1
        }
      ]
    };

    cadastrarCarrinho(carrinho, authorization).then(() => {
      cancelarCompra(authorization).then((response) => {
        expect(response.status).to.equal(200);
        expect(response.body.message).to.include('Registro excluído com sucesso');
      });
    });
  });
});