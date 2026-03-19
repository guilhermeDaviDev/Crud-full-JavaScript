# SocialMedia CRUD

## Descrição
Este projeto implementa um sistema simples de CRUD (Create, Read, Update, Delete) simulando uma rede social básica. Ele permite gerenciar usuários e posts em memória, utilizando JavaScript puro.

## Estrutura
O sistema é baseado em um objeto principal:

- `socialMedia`
  - `usuarios`: lista de usuários
  - `posts`: lista de posts

Cada post contém:
- `id`
- `owner` (autor)
- `content` (conteúdo)

## Funcionalidades

### Create (criação de post)
Função: `criaPost`

Responsável por:
- Criar um novo post
- Gerar um identificador único
- Adicionar o post à lista

Entrada:
- `owner`
- `content`

---

### Read (leitura de posts)
Função: `pegaPosts`

Responsável por:
- Retornar todos os posts existentes

---

### Update (atualização de post)
Função: `atualizaContentDoPost`

Responsável por:
- Buscar um post pelo `id`
- Atualizar o conteúdo do post

Comportamento:
- Caso o post não exista, exibe mensagem de erro

---

### Delete (remoção de post)
Função: `apagaPost`

Responsável por:
- Remover um post com base no `id`
- Atualizar a lista de posts

---

## Intuito do Projeto
Este projeto tem como objetivo:

- Praticar conceitos fundamentais de JavaScript
- Entender manipulação de arrays e objetos
- Aplicar operações básicas de CRUD
- Simular a lógica de um backend simples

---

## Observações
- Os dados são armazenados apenas em memória (não persistem)
- Não há validação de dados
- Não há sistema de autenticação

---

## License

This project is licensed under the MIT License.