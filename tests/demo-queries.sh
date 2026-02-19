#!/bin/bash
# demo-queries.sh - exemplos de consultas MongoDB
# trab2 bd2 - Matheus

CONTAINER="mongo-auth"
DB="universidade"

CYAN='\033[0;36m'
YELLOW='\033[1;33m'
GREEN='\033[0;32m'
BOLD='\033[1m'
NC='\033[0m'

run_query() {
  local label="$1"
  local user="$2"
  local password="$3"
  local auth_db="$4"
  local command="$5"

  echo -e "${CYAN}━━━ ${label} ━━━${NC}"
  echo -e "${YELLOW}Usuário: ${user} | Comando: ${command}${NC}"
  echo ""
  docker exec "$CONTAINER" mongosh \
    --quiet \
    --username "$user" \
    --password "$password" \
    --authenticationDatabase "$auth_db" \
    "$DB" \
    --eval "$command" 2>&1
  echo ""
}

echo ""
echo "   DEMO QUERIES - MongoDB (universidade)"
echo ""

# queries do coordenador
echo -e "${GREEN}>> COORDENADOR${NC}"
echo ""

run_query "Listar todos os alunos ativos de Ciência da Computação" \
  "coordenador" "coord123" "$DB" \
  "db.alunos.find({curso: 'Ciência da Computação', ativo: true}, {nome:1, matricula:1, _id:0}).sort({nome:1})"

run_query "Disciplinas com pré-requisitos" \
  "coordenador" "coord123" "$DB" \
  'db.disciplinas.find({pre_requisitos: {$ne: []}}, {codigo:1, nome:1, pre_requisitos:1, _id:0})'

run_query "Matrículas do semestre 2025/1 (em andamento)" \
  "coordenador" "coord123" "$DB" \
  "db.matriculas.find({semestre: '2025/1'}, {aluno_matricula:1, disciplina_codigo:1, status:1, _id:0})"

# queries do analista (aggregations)
echo -e "${GREEN}>> ANALISTA (aggregations)${NC}"
echo ""

run_query "Média de notas por disciplina (aprovados)" \
  "analista" "anali123" "$DB" \
  'db.matriculas.aggregate([
    {$match: {status: "Aprovado"}},
    {$group: {_id: "$disciplina_codigo", media_nota: {$avg: "$nota"}, total_aprovados: {$sum: 1}}},
    {$sort: {media_nota: -1}}
  ])'

run_query "Quantidade de alunos por curso" \
  "analista" "anali123" "$DB" \
  'db.alunos.aggregate([
    {$group: {_id: "$curso", total: {$sum: 1}, ativos: {$sum: {$cond: ["$ativo", 1, 0]}}}},
    {$sort: {total: -1}}
  ])'

run_query "Distribuição de status das matrículas" \
  "analista" "anali123" "$DB" \
  'db.matriculas.aggregate([
    {$group: {_id: "$status", quantidade: {$sum: 1}}},
    {$sort: {quantidade: -1}}
  ])'

run_query "Professores por departamento" \
  "analista" "anali123" "$DB" \
  'db.professores.aggregate([
    {$group: {_id: "$departamento", total: {$sum: 1}, titulacoes: {$addToSet: "$titulacao"}}},
    {$sort: {total: -1}}
  ])'

# queries do auditor
echo -e "${GREEN}>> AUDITOR${NC}"
echo ""

run_query "Total de documentos por coleção" \
  "auditor_user" "audit123" "$DB" \
  "var cols = ['alunos','professores','disciplinas','matriculas'];
   cols.forEach(function(c) {
     print(c + ': ' + db.getCollection(c).countDocuments({}) + ' documentos');
   });"

run_query "Alunos inativos" \
  "auditor_user" "audit123" "$DB" \
  "db.alunos.find({ativo: false}, {nome:1, matricula:1, curso:1, _id:0})"

# queries do professor
echo -e "${GREEN}>> PROFESSOR (so leitura)${NC}"
echo ""

run_query "Consultar disciplinas do departamento de Informática" \
  "professor" "prof123" "$DB" \
  "db.disciplinas.find({departamento: 'Informática'}, {codigo:1, nome:1, carga_horaria:1, _id:0}).sort({codigo:1})"

run_query "Buscar professores doutores" \
  "professor" "prof123" "$DB" \
  "db.professores.find({titulacao: 'Doutor'}, {nome:1, departamento:1, _id:0})"

echo ""
