# language: pt
Funcionalidade: Login
  Como um usuário do sistema
  Eu quero realizar login
  Para acessar a aplicação com minhas credenciais

  Cenário: CT-LOGIN-001 - Deve realizar login com sucesso
    Dado que um novo usuário foi criado
    E o usuário foi cadastrado no sistema
    Quando o usuário realiza login com credenciais válidas
    Então o status da resposta deve ser 200
    E a mensagem deve ser "Login realizado com sucesso"
    E deve receber um token de autorização

  Cenário: CT-LOGIN-002 - Não deve realizar login com credenciais inválidas
    Quando o usuário tenta fazer login com email 'invalido@qa.com' e senha 'errado'
    Então o status da resposta deve ser 401
    E a mensagem de erro deve ser "Email e/ou senha inválidos"
