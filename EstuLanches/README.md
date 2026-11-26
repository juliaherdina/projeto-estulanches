# EstuLanches — implantação com Docker

## O que é
Aplicação web de exemplo para consultar produtos do cardápio, cadastrar produtos e registrar pedidos da cantina escolar.

## Tecnologias
- Node.js 22 + Express: servidor e rotas HTTP.
- PostgreSQL 16: banco de dados relacional.
- Docker: empacotamento da aplicação.
- Docker Compose: inicialização coordenada da aplicação e do banco.
- Node Test Runner + Supertest: testes automatizados de integração e validação.

## Pré-requisitos
Instale o Docker Desktop e o Visual Studio Code. No Docker Desktop, aguarde aparecer que o mecanismo está em execução.

## Como iniciar
1. Abra a pasta `EstuLanches` no Visual Studio Code.
2. No menu superior, clique em **Terminal > New Terminal** (Terminal > Novo Terminal).
3. Digite `docker compose up --build -d` e pressione Enter.
4. Aguarde o download das imagens e a criação dos containers.
5. Abra `http://localhost:3000` no navegador.
6. Abra `http://localhost:3000` para usar a tela do sistema. Confira também `http://localhost:3000/health` e `http://localhost:3000/api/products`.

## Verificar containers e logs
- Estado: `docker compose ps`
- Logs da aplicação: `docker compose logs app`
- Logs do banco: `docker compose logs db`
- Parar: `docker compose down`
- Parar e apagar também os dados do banco: `docker compose down -v` (não use se quiser preservar os pedidos).

## Testes
Com os containers iniciados, abra o terminal do VS Code e execute:
`docker compose exec app npm install --include=dev`
Depois:
`docker compose exec app npm test`

Os testes unitários verificam as regras de validação de produtos e pedidos. Os testes de integração verificam a conexão com o banco, a consulta de produtos e a rejeição de dados inválidos.

## Rotas da aplicação
- `GET /` página inicial.
- `GET /health` verifica a aplicação e o banco.
- `GET /api/products` lista produtos.
- `POST /api/products` cadastra produto. Exemplo JSON: `{"name":"Bolo","price":7.5}`.
- `GET /api/orders` lista pedidos.
- `POST /api/orders` registra pedido. Exemplo JSON: `{"student_name":"Ana","product_id":1,"quantity":2}`.

## Decisões de arquitetura
A aplicação foi separada em servidor (`server.js`), rotas e regras HTTP (`app.js`) e conexão/estrutura do banco (`db.js`). O PostgreSQL fica em um serviço separado. O Compose espera o banco ficar saudável antes de iniciar a aplicação. A senha deste exemplo é apenas para atividade escolar; não deve ser reutilizada em produção real.

## Observação
Este é um projeto didático funcional para demonstrar a implantação solicitada. Antes de uso real por uma escola, seriam necessários autenticação, controle de acesso, proteção de dados, cópias de segurança e revisão de segurança.
