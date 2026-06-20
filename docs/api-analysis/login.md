# Análise da API - Login

## Endpoint

**Método:** POST

**Rota:** /login

## Objetivo

Autenticar um usuário previamente cadastrado na aplicação e retornar um token de autorização para acesso aos endpoints protegidos.

---

## Dependências

Para que o login seja realizado com sucesso, é necessário que exista um usuário previamente cadastrado.

Fluxo:

POST /usuarios

↓

POST /login

↓

Token Bearer

---

## Request Body

### Campos

| Campo    | Tipo   | Exemplo                               |
| -------- | ------ | ------------------------------------- |
| email    | string | [fulano@qa.com](mailto:fulano@qa.com) |
| password | string | teste                                 |

### Exemplo de Requisição

```json
{
  "email": "fulano@qa.com",
  "password": "teste"
}
```

---

## Response - Sucesso

### Status Code

200 OK

### Exemplo

```json
{
  "message": "Login realizado com sucesso",
  "authorization": "Bearer eyJhbGciOiJIUzI1NiIs..."
}
```

### Campos Retornados

| Campo         | Tipo   |
| ------------- | ------ |
| message       | string |
| authorization | string |

---

## Response - Falha de Autenticação

### Status Code

401 Unauthorized

### Exemplo

```json
{
  "message": "Email e/ou senha inválidos"
}
```

### Campos Retornados

| Campo   | Tipo   |
| ------- | ------ |
| message | string |

---

## Headers Observados

### Content-Type

```text
application/json; charset=utf-8
```

### Access-Control-Allow-Origin

```text
*
```

### Headers de Segurança

```text
x-content-type-options: nosniff
x-frame-options: SAMEORIGIN
x-xss-protection: 1; mode=block
strict-transport-security
```

---

## Regras de Negócio Identificadas

### RN001

Usuário deve informar credenciais válidas para autenticação.

Resultado esperado:

* Status 200
* Mensagem de sucesso
* Retorno do token Bearer

---

### RN002

Usuário que informar e-mail ou senha inválidos não deve ser autenticado.

Resultado esperado:

* Status 401
* Mensagem "Email e/ou senha inválidos"

---

## Contrato da Requisição

```json
{
  "email": "string",
  "password": "string"
}
```

---

## Contrato da Resposta de Sucesso

```json
{
  "message": "string",
  "authorization": "string"
}
```

---

## Contrato da Resposta de Erro

```json
{
  "message": "string"
}
```

---

## Casos de Teste Identificados

### Positivos

* CT-LOGIN-001 - Realizar login com credenciais válidas

### Negativos

* CT-LOGIN-002 - Realizar login com credenciais inválidas
* CT-LOGIN-003 - Realizar login com usuário inexistente
* CT-LOGIN-004 - Realizar login sem informar e-mail
* CT-LOGIN-005 - Realizar login sem informar senha
* CT-LOGIN-006 - Realizar login com body vazio

---

## Casos Automatizados

* CT-LOGIN-001 ✅
* CT-LOGIN-002 ✅
