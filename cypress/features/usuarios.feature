# language: pt
Funcionalidade: Gerenciar Usuários
  Como um administrador do sistema
  Eu quero realizar operações de CRUD em usuários
  Para manter o cadastro de usuários atualizado

  # CADASTRO DE USUÁRIOS
  Cenário: CT-USU-001 - Deve cadastrar um novo usuário com sucesso
    Dado um novo usuário com dados válidos
    Quando o usuário é cadastrado no sistema
    Então o status da resposta deve ser 201
    E a mensagem deve ser "Cadastro realizado com sucesso"
    E um ID deve ser gerado para o usuário

  Cenário: CT-USU-002 - Não deve permitir cadastro sem preencher campos obrigatórios
    Dado um usuário com campos obrigatórios vazios
    Quando o sistema tenta cadastrar o usuário
    Então o status da resposta deve ser 400
    E a validação deve indicar que 'nome não pode ficar em branco'
    E a validação deve indicar que 'email não pode ficar em branco'
    E a validação deve indicar que 'password não pode ficar em branco'
    E a validação deve indicar que "administrador deve ser 'true' ou 'false'"

  Cenário: CT-USU-003 - Não deve permitir cadastro com email já existente
    Dado um usuário já cadastrado no sistema
    Quando o sistema tenta cadastrar outro usuário com o mesmo email
    Então o status da resposta deve ser 400
    E a mensagem de erro deve ser "Este email já está sendo usado"

  # LISTAR USUÁRIOS
  Cenário: CT-USU-004 - Deve listar usuários cadastrados
    Quando o sistema requisita a listagem de usuários
    Então o status da resposta deve ser 200
    E a resposta deve conter a propriedade 'quantidade'
    E a resposta deve conter a propriedade 'usuarios'
    E a propriedade 'usuarios' deve ser um array

  # BUSCAR USUÁRIO
  Cenário: CT-USU-005 - Deve buscar um usuário por ID com sucesso
    Dado um usuário já cadastrado no sistema
    Quando o sistema busca o usuário pelo seu ID
    Então o status da resposta deve ser 200
    E os dados do usuário devem corresponder aos dados cadastrados

  Cenário: CT-USU-006 - Deve retornar erro ao buscar ID inexistente
    Quando o sistema tenta buscar um usuário com ID inexistente '1234567890123456'
    Então o status da resposta deve ser 400
    E a mensagem de erro deve ser "Usuário não encontrado"

  # EDITAR USUÁRIO
  Cenário: CT-USU-007 - Deve editar um usuário existente com sucesso
    Dado um usuário já cadastrado no sistema
    Quando o usuário é editado com novos dados válidos
    Então o status da resposta deve ser 200
    E a mensagem deve ser "Registro alterado com sucesso"

  # EXCLUIR USUÁRIO
  Cenário: CT-USU-008 - Deve excluir um usuário com sucesso
    Dado um usuário já cadastrado no sistema
    Quando o usuário é excluído
    Então o status da resposta deve ser 200
    E a mensagem deve ser "Registro excluído com sucesso"
