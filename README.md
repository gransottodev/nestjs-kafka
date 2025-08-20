# Event-Driven Microservices Example

Este projeto demonstra uma arquitetura de microsserviços orientada a eventos utilizando NestJS, Kafka, MySQL e Prisma ORM. O domínio é composto por dois serviços principais: **Orders** e **Payments**, que se comunicam via eventos Kafka.

## Visão Geral

- **Orders**: Gerencia pedidos, armazena no banco e emite eventos de criação de pedidos.
- **Payments**: Gerencia pagamentos, armazena no banco e emite eventos de pagamento concluído.
- **Kafka**: Barramento de eventos para comunicação assíncrona entre os serviços.
- **MySQL**: Banco de dados relacional para persistência dos dados.
- **Prisma**: ORM para acesso ao banco de dados.
- **Control Center**: UI para monitoramento do Kafka.

## Estrutura do Projeto

```
apps/
  orders/      # Serviço de pedidos
  payments/    # Serviço de pagamentos
.docker/       # Scripts e init do MySQL
prisma/        # Schemas Prisma
```

## Subindo o ambiente

1. **Suba os serviços de infraestrutura:**

```sh
docker compose up -d
```

- Kafka: localhost:29092
- MySQL: localhost:3306
- Control Center: http://localhost:9021

2. **Instale as dependências:**

```sh
npm install
```

3. **Rode as migrations do Prisma:**

```sh
npx prisma migrate dev --schema=apps/orders/prisma/schema.prisma
npx prisma migrate dev --schema=apps/payments/prisma/schema.prisma
```

4. **Inicie os serviços:**

Em terminais separados:

```sh
npm run start -- --project orders
npm run start -- --project payments
```

## Principais comandos

- `npm run start:dev -- --project orders` — inicia Orders em modo dev
- `npm run start:dev -- --project payments` — inicia Payments em modo dev
- `docker compose up -d` — sobe Kafka, Zookeeper, MySQL e Control Center

## Exemplos de uso

- Criar pedido:
  - `POST http://localhost:3000/orders` com body `{ "clientId": 1, "price": 100 }`
- Listar pedidos:
  - `GET http://localhost:3000/orders`
- Listar pagamentos:
  - `GET http://localhost:3001/payments`

## Observações

- Os eventos são emitidos via EventEmitter e enviados ao Kafka por listeners dedicados.
- O Control Center pode ser acessado em http://localhost:9021 para monitorar tópicos e mensagens.
- As configurações de conexão (Kafka, MySQL) podem ser ajustadas no `docker-compose.yml`.

---

> Projeto de estudo de arquitetura event-driven com NestJS, Kafka e Prisma.
