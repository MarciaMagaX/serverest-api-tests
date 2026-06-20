# Casos de Teste - Login

## CT-LOGIN-001
Título: Deve realizar login com sucesso

Status: Automatizado ✅

Validações:
- Status Code 200
- Mensagem "Login realizado com sucesso"
- Token Bearer retornado

---

## CT-LOGIN-002
Título: Não deve realizar login com credenciais inválidas

Status: Automatizado ✅

Validações:
- Status Code 401
- Mensagem "Email e/ou senha inválidos"