# Análise da API - Usuários

## Endpoint Base

**Rota:** /usuarios

---

# POST /usuarios

## Objetivo

Cadastrar um novo usuário na aplicação.

---

## Request Body

### Campos

| Campo         | Tipo   | Obrigatório | Exemplo                               |
| ------------- | ------ | ----------- | ------------------------------------- |
| nome          | string | Sim         | Fulano da Silva                       |
| email         | string | Sim         | [fulano@qa.com](mailto:fulano@qa.com) |
| password      | string | Sim         | teste                                 |
| administrador | string | Sim         | true                                  |

### Exemplo

```json
{
  "nome": "Fulano da Silva",
  "email": "fulano@qa.com",
  "password": "teste",
  "administrador": "true"
}
```

---

## Responses

### 201 - Cadastro realizado com sucesso

```json
{
  "message": "Cadastro realizado com sucesso",
  "_id": "jogfODIlXsqxNFS2"
}
```

### 400 - E-mail já cadastrado

```json
{
  "message": "Este email já está sendo usado"
}
```

---

## Regras de Negócio

### RN001

Não é permitido cadastrar usuários com e-mail já utilizado.

Resultado esperado:

* Status 400
* Mensagem "Este email já está sendo usado"

---

### RN002

Todos os campos do cadastro são obrigatórios.

Resultado esperado:

* Status 400
* Mensagem informando campo obrigatório

Observação:
A documentação Swagger não detalha esse comportamento, porém foi identificado durante testes exploratórios.

---

### RN003

O sistema aceita senhas simples.

Exemplo validado:

```json
{
  "password": "0"
}
```

Resultado observado:

* Cadastro realizado com sucesso

Possível melhoria futura de regra de negócio.

---

# GET /usuarios

## Objetivo

Listar usuários cadastrados.

---

## Parâmetros Disponíveis

| Parâmetro     |
| ------------- |
| _id           |
| nome          |
| email         |
| password      |
| administrador |

---

## Response

### 200 - Lista de usuários

```json
{
  "quantidade": 1,
  "usuarios": [
    {
      "nome": "Fulano da Silva",
      "email": "fulano@qa.com",
      "password": "teste",
      "administrador": "true",
      "_id": "0uxuPY0cbmQhpEz1"
    }
  ]
}
```

---

# Endpoints Identificados

## Usuários

* GET /usuarios
* POST /usuarios
* GET /usuarios/{_id}
* PUT /usuarios/{_id}
* DELETE /usuarios/{_id}

---

## Dependências

O endpoint de Login depende da existência de um usuário cadastrado.

Fluxo:

POST /usuarios

↓

POST /login

---

## Casos de Teste Identificados

### Positivos

* CT-USU-001 - Cadastrar usuário com sucesso
* CT-USU-002 - Consultar usuários cadastrados

### Negativos

* CT-USU-003 - Não permitir cadastro com e-mail duplicado
* CT-USU-004 - Não permitir cadastro sem nome
* CT-USU-005 - Não permitir cadastro sem e-mail
* CT-USU-006 - Não permitir cadastro sem senha
* CT-USU-007 - Não permitir cadastro sem informar administrador

---

## Casos Automatizados

* CT-USU-001 ✅
* CT-USU-003 ✅
