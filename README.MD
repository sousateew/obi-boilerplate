# OBI Boilerplate
Boilerplate para resolver problemas da Olimpíada Brasileira de Informática (OBI) usando Node.js.

## Pré-requisitos

- **Node.js** (versão 12 ou superior) - [Download aqui](https://nodejs.org/)

Para verificar se já tem instalado, abra o Prompt de Comando e execute:

```bash
node --version
npm --version
```

## Instalação

1. Clone ou copie este repositório
2. Abra o Prompt de Comando (cmd) na pasta
3. Instale as dependências:

```bash
npm install
```

## Como Rodar

### Com entrada via arquivo:

```bash
node . < input.txt
```

### Com entrada manual:

```bash
node .
```

Após executar, digite os dados de entrada conforme solicitado pelo seu programa.

## Usando Printf e Scanf

### Printf

Exibe mensagens formatadas na tela:

```javascript
const { printf } = require("scanf-printf-obi");

printf("Hello, world!\n");
printf("Número: %d, Texto: %s\n", 42, "teste");
```

**Formatadores disponíveis:**
- `%s` - string
- `%d` - inteiro
- `%f` - número decimal
- `%c` - caractere
- `\n` - nova linha

### Scanf

Lê dados de entrada formatados:

```javascript
const { scanf } = require("scanf-printf-obi");

// Lê dois inteiros
var [a, b] = scanf("%d %d");

// Lê três strings
var [nome, sobrenome, cidade] = scanf("%s %s %s");

printf("Você digitou: %s %s\n", nome, sobrenome);
```

## Exemplo Completo

**main.js:**
```javascript
const { printf, scanf } = require("scanf-printf-obi");

// Lê nome e idade
var [nome, idade] = scanf("%s %d");

// Exibe na tela
printf("Olá, %s! Você tem %d anos.\n", nome, idade);
```

**input.txt:**
```
João 15
```

**Execução:**
```bash
node . < input.txt
```

**Saída:**
```
Olá, João! Você tem 15 anos.
```
