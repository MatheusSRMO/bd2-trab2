#!/bin/bash
# test-auth.sh - Testes de autenticacao e autorizacao do MongoDB
# Matheus - Trabalho 2 BD2
# rodar com: bash tests/test-auth.sh

set -e

CONTAINER="mongo-auth"
DB="universidade"

# cores pro terminal
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m'
BOLD='\033[1m'

PASS=0
FAIL=0

# executa teste e verifica se deu certo ou nao
run_test() {
  local description="$1"
  local user="$2"
  local password="$3"
  local command="$4"
  local expect_success="$5"  # "true" se espera sucesso, "false" se espera falha

  echo -ne "  ${CYAN}[TEST]${NC} ${description}... "

  output=$(docker exec "$CONTAINER" mongosh \
    --quiet \
    --username "$user" \
    --password "$password" \
    --authenticationDatabase "$DB" \
    "$DB" \
    --eval "$command" 2>&1) || true

  if [ "$expect_success" = "true" ]; then
    if echo "$output" | grep -qiE "unauthorized|MongoServerError|error"; then
      echo -e "${RED}[FAIL]${NC} (esperava sucesso, mas obteve erro)"
      echo "        Saída: $(echo "$output" | head -2)"
      FAIL=$((FAIL + 1))
    else
      echo -e "${GREEN}[PASS]${NC}"
      PASS=$((PASS + 1))
    fi
  else
    if echo "$output" | grep -qiE "unauthorized|MongoServerError"; then
      echo -e "${GREEN}[PASS]${NC} (bloqueio correto)"
      PASS=$((PASS + 1))
    else
      echo -e "${RED}[FAIL]${NC} (esperava bloqueio, mas operação foi permitida)"
      echo "        Saída: $(echo "$output" | head -2)"
      FAIL=$((FAIL + 1))
    fi
  fi
}

# teste com admin (auth no banco admin)
run_test_admin() {
  local description="$1"
  local command="$2"
  local expect_success="$3"

  echo -ne "  ${CYAN}[TEST]${NC} ${description}... "

  output=$(docker exec "$CONTAINER" mongosh \
    --quiet \
    --username "admin" \
    --password "admin123" \
    --authenticationDatabase "admin" \
    "$DB" \
    --eval "$command" 2>&1) || true

  if [ "$expect_success" = "true" ]; then
    if echo "$output" | grep -qiE "unauthorized|MongoServerError|error"; then
      echo -e "${RED}[FAIL]${NC}"
      FAIL=$((FAIL + 1))
    else
      echo -e "${GREEN}[PASS]${NC}"
      PASS=$((PASS + 1))
    fi
  else
    if echo "$output" | grep -qiE "unauthorized|MongoServerError"; then
      echo -e "${GREEN}[PASS]${NC} (bloqueio correto)"
      PASS=$((PASS + 1))
    else
      echo -e "${RED}[FAIL]${NC}"
      FAIL=$((FAIL + 1))
    fi
  fi
}

echo ""
echo "============================================="
echo "  TESTES DE AUTH - MongoDB (universidade)"
echo "============================================="
echo ""

# verifica se o container ta rodando
echo -e "${YELLOW}>> Verificando container...${NC}"
if docker ps --format '{{.Names}}' | grep -q "^${CONTAINER}$"; then
  echo -e "  ${GREEN}[OK]${NC} Container '${CONTAINER}' está em execução."
else
  echo -e "  ${RED}[ERRO]${NC} Container '${CONTAINER}' não encontrado. Execute 'docker compose up -d' primeiro."
  exit 1
fi
echo ""

# 1. testes do admin
echo -e "${YELLOW}>> 1. Testando ADMIN${NC}"
run_test_admin "Listar coleções" "db.getCollectionNames()" "true"
run_test_admin "Ler alunos" "db.alunos.findOne()" "true"
run_test_admin "Ler professores" "db.professores.findOne()" "true"
run_test_admin "Ler disciplinas" "db.disciplinas.findOne()" "true"
run_test_admin "Ler matrículas" "db.matriculas.findOne()" "true"
run_test_admin "Contar documentos" "db.alunos.countDocuments({})" "true"
echo ""

# 2. coordenador (gerencia alunos e disciplinas)
echo -e "${YELLOW}>> 2. Testando COORDENADOR${NC}"
run_test "Ler alunos" "coordenador" "coord123" "db.alunos.findOne()" "true"
run_test "Inserir aluno" "coordenador" "coord123" \
  "db.alunos.insertOne({nome:'Teste Coord', email:'teste.coord@edu.ufes.br', matricula:'9999999999', curso:'Teste', ativo:true})" "true"
run_test "Atualizar aluno" "coordenador" "coord123" \
  "db.alunos.updateOne({matricula:'9999999999'}, {\$set:{nome:'Teste Atualizado'}})" "true"
run_test "Remover aluno de teste" "coordenador" "coord123" \
  "db.alunos.deleteOne({matricula:'9999999999'})" "true"
run_test "Ler disciplinas" "coordenador" "coord123" "db.disciplinas.findOne()" "true"
run_test "Inserir disciplina" "coordenador" "coord123" \
  "db.disciplinas.insertOne({codigo:'TST00001', nome:'Teste', carga_horaria:NumberInt(60), departamento:'Teste'})" "true"
run_test "Remover disciplina de teste" "coordenador" "coord123" \
  "db.disciplinas.deleteOne({codigo:'TST00001'})" "true"
run_test "Ler matrículas" "coordenador" "coord123" "db.matriculas.findOne()" "true"
run_test "Ler professores" "coordenador" "coord123" "db.professores.findOne()" "true"
echo ""

# 3. secretaria (so alunos)
echo -e "${YELLOW}>> 3. Testando SECRETARIA${NC}"
run_test "Ler alunos" "secretaria" "secr123" "db.alunos.findOne()" "true"
run_test "Inserir aluno" "secretaria" "secr123" \
  "db.alunos.insertOne({nome:'Teste Secr', email:'teste.secr@edu.ufes.br', matricula:'8888888888', curso:'Teste', ativo:true})" "true"
run_test "Remover aluno de teste" "secretaria" "secr123" \
  "db.alunos.deleteOne({matricula:'8888888888'})" "true"
run_test "Ler matrículas" "secretaria" "secr123" "db.matriculas.findOne()" "true"
run_test "Inserir disciplina" "secretaria" "secr123" \
  "db.disciplinas.insertOne({codigo:'TST00002', nome:'Teste', carga_horaria:NumberInt(60), departamento:'Teste'})" "false"
run_test "Ler professores" "secretaria" "secr123" \
  "db.professores.findOne()" "false"
run_test "Inserir professor" "secretaria" "secr123" \
  "db.professores.insertOne({nome:'Teste', email:'test@ufes.br', departamento:'Teste'})" "true"
echo ""

# 4. professor (so leitura)
echo -e "${YELLOW}>> 4. Testando PROFESSOR${NC}"
run_test "Ler alunos" "professor" "prof123" "db.alunos.findOne()" "true"
run_test "Ler professores" "professor" "prof123" "db.professores.findOne()" "true"
run_test "Ler disciplinas" "professor" "prof123" "db.disciplinas.findOne()" "true"
run_test "Inserir aluno" "professor" "prof123" \
  "db.alunos.insertOne({nome:'Hack', email:'hack@edu.ufes.br', matricula:'0000000000', curso:'Hack'})" "false"
run_test "Remover disciplina" "professor" "prof123" \
  "db.disciplinas.deleteOne({codigo:'INF09100'})" "false"
run_test "Atualizar professor" "professor" "prof123" \
  "db.professores.updateOne({}, {\$set:{nome:'Hackeado'}})" "false"
run_test "Ler matrículas" "professor" "prof123" \
  "db.matriculas.findOne()" "false"
echo ""

# 5. auditor (le tudo mas nao escreve)
echo -e "${YELLOW}>> 5. Testando AUDITOR${NC}"
run_test "Ler alunos" "auditor_user" "audit123" "db.alunos.findOne()" "true"
run_test "Ler professores" "auditor_user" "audit123" "db.professores.findOne()" "true"
run_test "Ler disciplinas" "auditor_user" "audit123" "db.disciplinas.findOne()" "true"
run_test "Ler matrículas" "auditor_user" "audit123" "db.matriculas.findOne()" "true"
run_test "Inserir aluno" "auditor_user" "audit123" \
  "db.alunos.insertOne({nome:'Audit Hack', email:'audit@edu.ufes.br', matricula:'1111111111', curso:'Hack'})" "false"
run_test "Remover matrícula" "auditor_user" "audit123" \
  "db.matriculas.deleteOne({})" "false"
echo ""

# 6. analista (relatorios e aggregation)
echo -e "${YELLOW}>> 6. Testando ANALISTA${NC}"
run_test "Ler alunos" "analista" "anali123" "db.alunos.findOne()" "true"
run_test "Ler matrículas" "analista" "anali123" "db.matriculas.findOne()" "true"
run_test "Aggregation: média de notas" "analista" "anali123" \
  "db.matriculas.aggregate([{\$match:{status:'Aprovado'}}, {\$group:{_id:null, media:{\$avg:'\$nota'}}}])" "true"
run_test "Aggregation: alunos por curso" "analista" "anali123" \
  "db.alunos.aggregate([{\$group:{_id:'\$curso', total:{\$sum:1}}}])" "true"
run_test "Inserir dado" "analista" "anali123" \
  "db.alunos.insertOne({nome:'Hack', email:'hack2@edu.ufes.br', matricula:'2222222222', curso:'Hack'})" "false"
echo ""

# 7. testa login errado
echo -e "${YELLOW}>> 7. Testando login invalido${NC}"

echo -ne "  ${CYAN}[TEST]${NC} Login com senha errada... "
output=$(docker exec "$CONTAINER" mongosh \
  --quiet \
  --username "professor" \
  --password "senhaerrada" \
  --authenticationDatabase "$DB" \
  "$DB" \
  --eval "db.alunos.findOne()" 2>&1) || true
if echo "$output" | grep -qiE "Authentication failed|MongoServerError|error"; then
  echo -e "${GREEN}[PASS]${NC} (autenticação negada corretamente)"
  PASS=$((PASS + 1))
else
  echo -e "${RED}[FAIL]${NC}"
  FAIL=$((FAIL + 1))
fi

echo -ne "  ${CYAN}[TEST]${NC} Login com usuário inexistente... "
output=$(docker exec "$CONTAINER" mongosh \
  --quiet \
  --username "usuario_fake" \
  --password "abc123" \
  --authenticationDatabase "$DB" \
  "$DB" \
  --eval "db.alunos.findOne()" 2>&1) || true
if echo "$output" | grep -qiE "Authentication failed|MongoServerError|error"; then
  echo -e "${GREEN}[PASS]${NC} (autenticação negada corretamente)"
  PASS=$((PASS + 1))
else
  echo -e "${RED}[FAIL]${NC}"
  FAIL=$((FAIL + 1))
fi
echo ""

# resultado final
TOTAL=$((PASS + FAIL))
echo ""
echo "  RESULTADO: $TOTAL testes"
echo -e "  ${GREEN}Passou: $PASS${NC} | ${RED}Falhou: $FAIL${NC}"
echo ""

