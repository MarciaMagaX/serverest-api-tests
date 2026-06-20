const { faker } = require('@faker-js/faker');

function criarUsuario() {
  return {
    nome: faker.person.fullName(),
    email: faker.internet.email().toLowerCase(),
    password: 'teste',
    administrador: 'true'
  };
}

module.exports = {
  criarUsuario
};