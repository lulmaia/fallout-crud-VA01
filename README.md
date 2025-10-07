# Fallout CRUD - VA01

## 📖 Descrição
CRUD para gerenciamento de personagens do universo de Fallout, desenvolvida em JavaScript com Jest para testes unitários.

## 🎯 Funcionalidades
- ✅ Criar personagens com validação de dados
- ✅ Listar todos os personagens
- ✅ Buscar personagem por ID
- ✅ Atualizar dados de personagens existentes
- ✅ Deletar personagens
- ✅ Tratamento de erros para operações inválidas

## 📋 Regras de Negócio

### Criação de Personagens
- **Nome**: obrigatório (string não vazia)
- **Facção**: obrigatória (string não vazia)
- **Nível**: obrigatório (número válido)
- Cada personagem recebe um ID único sequencial

### Validações Implementadas
1. **Dados obrigatórios**: Nome, facção e nível devem ser fornecidos
2. **Tipo de nível**: Deve ser um número válido
3. **Busca por ID**: Lança erro se personagem não existir
4. **Exclusão**: Lança erro se tentar deletar personagem inexistente
5. **Atualização**: Permite atualizar campos individuais ou múltiplos

## 🏗️ Estrutura do Projeto

```
fallout-crud/
├── package.json          # Dependências e scripts
├── jest.config.js        # Configuração do Jest
├── README.md            # Documentação
├── src/
│   ├── index.js         # Arquivo principal da aplicação
│   ├── models/
│   │   └── Character.js # Modelo de dados do personagem
│   └── services/
│       └── CharacterService.js # Lógica de negócio CRUD
└── tests/
    └── CharacterService.test.js # Testes unitários
```

## 🚀 Como Executar

### Pré-requisitos
- Node.js (versão 14 ou superior)
- npm

> **Nota**: O projeto utiliza ES Modules, garantindo compatibilidade com versões modernas do Node.js.

### Instalação
```bash
# Clone o repositório
git clone <https://github.com/lulmaia/fallout-crud-VA01.git >

# Instale as dependências
npm install
```

### Executar a aplicação
```bash
npm start
```

### Executar testes
```bash
# Executar todos os testes com cobertura
npm test

# Ou executar diretamente com Jest
node --experimental-vm-modules node_modules/jest/bin/jest.js --coverage
```

## 🧪 Cobertura de Testes

Abaixo está o relatório de cobertura dos testes realizados:

![Relatório de cobertura](images/coverage-report.png)

> **Cobertura Atual**: ~99% das linhas de código testadas com cenários completos de sucesso e erro.

### Cenários Testados
- ✅ Criação de personagem com dados válidos
- ✅ Listagem de personagens
- ✅ Busca por ID existente
- ✅ Atualização de campos individuais e múltiplos
- ✅ Exclusão de personagem existente
- ✅ Erro ao criar com dados inválidos
- ✅ Erro ao deletar personagem inexistente

### Métodos Cobertos
- `create()` - 100% das linhas
- `list()` - 100% das linhas
- `getById()` - 100% das linhas
- `update()` - 100% das linhas
- `delete()` - 100% das linhas

Observação: Apenas uma pequena linha no CharacterService.js não foi coberta, mas todas as funcionalidades críticas possuem testes completos.

## 📋 Regras de Negócio Testadas

### RN01 - Criação de Personagens
- ✅ **Teste**: Criação com dados válidos (nome, facção, nível)
- ✅ **Teste**: Validação de nome obrigatório
- ✅ **Teste**: Validação de facção obrigatória
- ✅ **Teste**: Validação de nível obrigatório e numérico
- ✅ **Teste**: Geração automática de ID sequencial

### RN02 - Listagem de Personagens
- ✅ **Teste**: Retorno de lista vazia quando não há personagens
- ✅ **Teste**: Retorno de todos os personagens cadastrados

### RN03 - Busca por ID
- ✅ **Teste**: Busca de personagem existente
- ✅ **Teste**: Erro ao buscar personagem inexistente

### RN04 - Atualização de Personagens
- ✅ **Teste**: Atualização de campo individual
- ✅ **Teste**: Atualização de múltiplos campos
- ✅ **Teste**: Manutenção de campos não alterados

### RN05 - Exclusão de Personagens
- ✅ **Teste**: Exclusão de personagem existente
- ✅ **Teste**: Erro ao tentar excluir personagem inexistente
- ✅ **Teste**: Remoção completa do personagem da lista

### Correspondência Testes x Regras
Todos os cenários de negócio definidos possuem testes unitários correspondentes, garantindo que as regras sejam respeitadas e validadas automaticamente.

## 📝 Observações Técnicas
- Projeto configurado com ES Modules (`"type": "module"` no package.json)
- Jest executado com flag `--experimental-vm-modules` para suporte a ES Modules
- Relatório de cobertura gerado automaticamente na pasta `coverage/`
- Armazenamento em memória (array) para simplicidade do exemplo

## 🛠️ Tecnologias
- **JavaScript ES6+** - Linguagem principal
- **Node.js** - Runtime de execução
- **Jest** - Framework de testes
- **ES Modules** - Sistema de módulos

## 📊 Estatísticas do Projeto
- **Arquivos de código**: 3 (Character.js, CharacterService.js, index.js)
- **Arquivos de teste**: 1 (CharacterService.test.js)
- **Métodos testados**: 5 (create, list, getById, update, delete)
- **Cenários de teste**: 7 casos completos