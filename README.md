# MongoDB — Autenticação, Autorização e Inicialização Automática via Docker

**Disciplina:** Banco de Dados II — UFES

## Descrição da Arquitetura

```
┌────────────────────────────────────────────────┐
│              Docker Container                  │
│                                                │
│   MongoDB 7.0 (--auth)                         │
│   ├── Banco: universidade                      │
│   ├── 5 roles customizados                     │
│   ├── 5 usuários                               │
│   └── 4 coleções com dados                     │
│                                                │
│   Volume: mongo_data (persistência)            │
│   Scripts: docker-entrypoint-initdb.d/         │
└────────────────────────────────────────────────┘
                    │
               Port 27017
```

**Componentes:**
- **MongoDB 7.0** com autenticação habilitada (`--auth`)
- **docker-compose.yml** com volume e montagem de scripts
- **docker-entrypoint-initdb.d/** com scripts de inicialização

---

## Estrutura do Projeto

```
trab2/
├── docker-compose.yml
├── docker-entrypoint-initdb.d/
│   ├── 01-create-roles.js
│   ├── 02-create-users.js
│   ├── 03-create-collections.js
│   └── 04-insert-data.js
├── tests/
│   ├── test-auth.sh
│   └── demo-queries.sh
└── README.md
```

---

## Fluxo de Inicialização do MongoDB

1. `docker compose up -d` inicia o container
2. MongoDB inicia com `--auth` (autenticação habilitada)
3. Usuário root criado via `MONGO_INITDB_ROOT_USERNAME/PASSWORD`
4. Scripts executados em ordem alfabética:
   - `01-create-roles.js` → Cria roles customizados
   - `02-create-users.js` → Cria usuários com roles
   - `03-create-collections.js` → Cria coleções com validação
   - `04-insert-data.js` → Insere dados iniciais

> Scripts executados apenas na primeira inicialização (volume vazio).

---

## Ingestão Automática de Dados

Os scripts em `docker-entrypoint-initdb.d/` são executados pelo `mongosh` com privilégios de administrador.

**Dados inseridos:**
| Coleção | Documentos |
|---------|------------|
| professores | 10 |
| disciplinas | 12 |
| alunos | 15 |
| matriculas | 30 |

**Comportamento pós-inicialização:**
- Usuários com permissão conseguem consultar os dados
- Usuários sem permissão recebem erro `not authorized`

---

## Roles e Permissões

| Role | Permissões |
|------|------------|
| `leitorAcademico` | Leitura em alunos, professores, disciplinas |
| `gestorAlunos` | CRUD em alunos e matrículas |
| `gestorDisciplinas` | CRUD em disciplinas e professores |
| `auditor` | Leitura em todas as coleções |
| `analistaRelatorios` | Leitura + aggregation em todas as coleções |

---

## Usuários e Credenciais

| Usuário | Senha | Role |
|---------|-------|------|
| admin | admin123 | root (banco admin) |
| coordenador | coord123 | gestorAlunos + gestorDisciplinas |
| secretaria | secr123 | gestorAlunos |
| professor | prof123 | leitorAcademico |
| auditor_user | audit123 | auditor |
| analista | anali123 | analistaRelatorios |

---

## Como Executar

```bash
# Subir o ambiente
docker compose up -d

# Verificar logs
docker compose logs -f mongodb

# Conectar como admin
docker exec -it mongo-auth mongosh -u admin -p admin123 --authenticationDatabase admin universidade
```

---

## Exemplos de Testes de Autenticação e Autorização

### Executar testes automatizados
```bash
bash tests/test-auth.sh
```

### Testes manuais

**Login com diferentes usuários:**
```bash
# Admin (sucesso)
docker exec -it mongo-auth mongosh -u admin -p admin123 --authenticationDatabase admin universidade

# Professor (sucesso)
docker exec -it mongo-auth mongosh -u professor -p prof123 --authenticationDatabase universidade universidade

# Senha errada (falha)
docker exec -it mongo-auth mongosh -u professor -p senhaerrada --authenticationDatabase universidade universidade
```

**Operações permitidas:**
```bash
# Professor lê alunos (OK)
docker exec mongo-auth mongosh -u professor -p prof123 --authenticationDatabase universidade universidade --eval "db.alunos.findOne()"
```

**Operações negadas:**
```bash
# Professor tenta inserir (BLOQUEADO)
docker exec mongo-auth mongosh -u professor -p prof123 --authenticationDatabase universidade universidade --eval "db.alunos.insertOne({nome:'X', email:'x@x.com', matricula:'000', curso:'Y'})"

# Secretária tenta ler professores (BLOQUEADO)
docker exec mongo-auth mongosh -u secretaria -p secr123 --authenticationDatabase universidade universidade --eval "db.professores.findOne()"
```

---

## Reset do Ambiente

```bash
# Parar e remover volume
docker compose down -v

# Subir novamente (scripts reexecutados)
docker compose up -d
```

---

## Capturas de Tela

- Inicialização do container
 ![alt text](initialization.png)
- Execução dos testes (`test-auth.sh`)
 ![alt text](exec.png)

---

## Referências

- [MongoDB Authentication](https://www.mongodb.com/docs/manual/core/authentication/)
- [MongoDB Role-Based Access Control](https://www.mongodb.com/docs/manual/core/authorization/)
- [MongoDB Docker Image](https://hub.docker.com/_/mongo)
