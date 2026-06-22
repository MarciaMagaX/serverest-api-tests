# Conversão para Gherkin com BDD

## Resumo das Alterações

Os cenários de teste foram convertidos para o padrão Gherkin com BDD (Behavior-Driven Development). A estrutura segue o padrão: **Given-When-Then** (Dado-Quando-Então).

### Estrutura BDD Implementada

```
Given (Dado) - Contexto inicial/precondições
When (Quando) - Ação realizada
Then (Então) - Resultado esperado
```

### Arquivos Criados

#### 1. **Arquivos Feature (.feature)**
- `cypress/features/login.feature` - Especificação Gherkin para Login
- `cypress/features/usuarios.feature` - Especificação Gherkin para Gerenciar Usuários

Estes arquivos contêm a especificação em linguagem natural (português) dos cenários de teste.

#### 2. **Arquivos de Teste Refatorados (.cy.js)**

Todos os arquivos de teste foram refatorados para incluir:
- ✅ Comentários em formato de blocos de documentação com o padrão BDD
- ✅ Nomenclatura de "describe" e "it" seguindo a estrutura Gherkin
- ✅ Organização do código em blocos Given (Dado), When (Quando), Then (Então)
- ✅ Nomes descritivos em português

#### Arquivos Modificados:
```
cypress/e2e/login/login.cy.js
├── CT-LOGIN-001 (Dado um novo usuário | Quando realiza login | Então deve fazer login com sucesso)
└── CT-LOGIN-002 (Quando tenta login com inválidas | Então deve retornar erro)

cypress/e2e/usuarios/cadastroUsuario.cy.js
├── CT-USU-001 (Dado novo usuário | Quando cadastra | Então deve ser criado)
├── CT-USU-002 (Dado usuário com campos vazios | Quando tenta cadastrar | Então retornar erro)
└── CT-USU-003 (Dado usuário já cadastrado | Quando tenta outro com mesmo email | Então erro)

cypress/e2e/usuarios/listarUsuarios.cy.js
└── CT-USU-004 (Quando requisita listagem | Então retornar lista com sucesso)

cypress/e2e/usuarios/buscarUsuario.cy.js
├── CT-USU-005 (Dado usuário cadastrado | Quando busca por ID | Então retornar dados corretos)
└── CT-USU-006 (Quando busca ID inexistente | Então retornar erro)

cypress/e2e/usuarios/editarUsuario.cy.js
└── CT-USU-007 (Dado usuário cadastrado | Quando edita | Então atualizar com sucesso)

cypress/e2e/usuarios/excluirUsuario.cy.js
└── CT-USU-008 (Dado usuário cadastrado | Quando exclui | Então remover com sucesso)
```

## Padrão de Documentação nos Testes

Cada cenário agora inclui um comentário de bloco com a estrutura:

```javascript
/**
 * Cenário: CT-XXX-XXX - Descrição do cenário
 * Dado: precondição/contexto inicial
 * Quando: ação realizada
 * Então: resultado esperado
 * E: validações adicionais
 */
it('CT-XXX-XXX - Dado ... | Quando ... | Então ...', () => {
  // Given: ...
  
  // When: ...
  
  // Then: ...
});
```

## Benefícios da Abordagem BDD

✅ **Legibilidade** - Testes são autoexplicativos e em linguagem natural
✅ **Rastreabilidade** - Cada cenário mapeia para um requisito/caso de teste
✅ **Manutenibilidade** - Estrutura clara de precondições, ações e validações
✅ **Comunicação** - Não-desenvolvedores conseguem entender os testes
✅ **Documentação Viva** - Os testes funcionam como documentação do sistema

## Como Usar os Arquivos Feature

Os arquivos `.feature` servem como:
1. **Especificação** - Documento vivo que descreve o comportamento esperado
2. **Comunicação** - Linguagem comum entre desenvolvedores e stakeholders
3. **Rastreabilidade** - Mapeamento entre requisitos e testes

Para implementar um framework Cucumber com estes arquivos feature, seria necessário:
1. Instalar `@cypress/schematic` ou similar
2. Criar step definitions para mapear as linhas do Gherkin ao código Cypress
3. Integrar o preprocessador Cucumber no `cypress.config.js`

Por enquanto, os testes continuam funcionando no formato Cypress com a estrutura BDD documentada nos comentários.

## Próximos Passos Recomendados

1. **Opcional**: Integrar Cucumber/Gherkin preprocessor se desejar rodar diretamente os arquivos `.feature`
2. **Manter sincronizado**: Manter os cenários nos arquivos `.feature` alinhados com os testes `.cy.js`
3. **Step Definitions**: Se integrar Cucumber, criar bibliotecas reutilizáveis de steps
