# Casos de Teste - Usuários

## CT-USU-001
Título: Deve cadastrar usuário com sucesso

Status: Automatizado ✅

Validações:
- Status Code 201
- Mensagem "Cadastro realizado com sucesso"
- Retorno do _id

---

## CT-USU-003
Título: Não deve permitir cadastro com email já existente

Status: Automatizado ✅

Validações:
- Status Code 400
- Mensagem "Este email já está sendo usado"