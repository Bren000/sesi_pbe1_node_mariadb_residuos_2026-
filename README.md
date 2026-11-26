# Sistema de Monitoramento de Resíduos

## Descrição do Projeto

O projeto tem como objetivo desenvolver uma API para monitorar ocorrências de descarte irregular de resíduos no município de Amparo. O sistema permite cadastrar usuários, registrar ocorrências, consultar informações e acompanhar o tratamento dos resíduos.

## Tecnologias Utilizadas

- Node.js
- Express
- MariaDB
- MySQL2
- Insomnia
- JavaScript

## Diagrama de Classes

O diagrama de classes do projeto está disponível na pasta `docs`.

![Diagrama de Classes](docs/der_residuos.png)

## Como Executar o Projeto

1. Instale o Node.js.
2. Abra o projeto no VS Code.
3. Inicie o MySQL pelo XAMPP.
4. Abra o phpMyAdmin.
5. Execute o arquivo `db/script.sql` para criar o banco de dados.
6. Abra o terminal na pasta do projeto.
7. Instale as dependências:

```bash
npm install
```

8. Inicie o servidor:

```bash
npm run dev
```

O servidor estará disponível em:

`http://localhost:3000`



## Testes

Listar usuários:
![GET](docs/listar.usuarios.png)

![Get](docs/buscar.id.png)

![POST](docs/cadastrar.usuario.png)

![PUT](docs/atualizar.usuario.png)

![DELETE](docs/excluir.usuario.png)

![GET](docs/listar.ocorrencias.png)

![GET](docs/buscar.ocorrencia.png)

![POST](docs/cadastrar.ocorrencia.png)

![PUT](docs/atualizar.ocorrencia.png)

![DELETE](docs/excluir.ocorrencia.png)

![GET](docs/mostrar.total.png)

