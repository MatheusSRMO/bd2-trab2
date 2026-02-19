// =============================================================================
// 02-create-users.js
// Criação de usuários no banco "universidade" com roles associados
//
// Usuários criados:
//   - coordenador  → gestorAlunos + gestorDisciplinas (acesso total ao CRUD)
//   - secretaria   → gestorAlunos (gerencia alunos e matrículas)
//   - professor    → leitorAcademico (apenas consulta)
//   - auditor_user → auditor (leitura ampla para auditoria)
//   - analista     → analistaRelatorios (leitura + aggregation)
// =============================================================================

db = db.getSiblingDB("universidade");

print("========================================");
print("  ETAPA 2: Criação de Usuários");
print("========================================");

// ---------------------------------------------------------------------------
// Usuário: coordenador
// Perfil: Coordenador de curso — acesso total a alunos, matrículas,
//         disciplinas e professores.
// ---------------------------------------------------------------------------
db.createUser({
  user: "coordenador",
  pwd: "coord123",
  roles: [
    { role: "gestorAlunos", db: "universidade" },
    { role: "gestorDisciplinas", db: "universidade" }
  ]
});
print("[OK] Usuário 'coordenador' criado (roles: gestorAlunos, gestorDisciplinas).");

// ---------------------------------------------------------------------------
// Usuário: secretaria
// Perfil: Secretaria acadêmica — gerencia alunos e matrículas,
//         mas NÃO pode alterar disciplinas ou professores.
// ---------------------------------------------------------------------------
db.createUser({
  user: "secretaria",
  pwd: "secr123",
  roles: [
    { role: "gestorAlunos", db: "universidade" }
  ]
});
print("[OK] Usuário 'secretaria' criado (role: gestorAlunos).");

// ---------------------------------------------------------------------------
// Usuário: professor
// Perfil: Docente — pode apenas consultar dados de alunos, professores
//         e disciplinas. Não pode inserir, atualizar ou remover.
// ---------------------------------------------------------------------------
db.createUser({
  user: "professor",
  pwd: "prof123",
  roles: [
    { role: "leitorAcademico", db: "universidade" }
  ]
});
print("[OK] Usuário 'professor' criado (role: leitorAcademico).");

// ---------------------------------------------------------------------------
// Usuário: auditor_user
// Perfil: Auditor institucional — pode ler qualquer coleção,
//         mas não pode modificar nenhum dado.
// ---------------------------------------------------------------------------
db.createUser({
  user: "auditor_user",
  pwd: "audit123",
  roles: [
    { role: "auditor", db: "universidade" }
  ]
});
print("[OK] Usuário 'auditor_user' criado (role: auditor).");

// ---------------------------------------------------------------------------
// Usuário: analista
// Perfil: Analista de dados — pode ler e fazer aggregations para
//         gerar relatórios, mas não pode modificar dados.
// ---------------------------------------------------------------------------
db.createUser({
  user: "analista",
  pwd: "anali123",
  roles: [
    { role: "analistaRelatorios", db: "universidade" }
  ]
});
print("[OK] Usuário 'analista' criado (role: analistaRelatorios).");

print("");
print(">> Todos os usuários foram criados com sucesso!");
print(">> Listando usuários do banco 'universidade':");
printjson(db.getUsers());
print("");

print("╔═══════════════════════════════════════════════════╗");
print("║         TABELA DE CREDENCIAIS DOS USUÁRIOS        ║");
print("╠════════════════╦═══════════╦══════════════════════╣");
print("║ Usuário        ║ Senha     ║ Role(s)              ║");
print("╠════════════════╬═══════════╬══════════════════════╣");
print("║ admin          ║ admin123  ║ root (superusuário)  ║");
print("║ coordenador    ║ coord123  ║ gestorAlunos +       ║");
print("║                ║           ║ gestorDisciplinas    ║");
print("║ secretaria     ║ secr123   ║ gestorAlunos         ║");
print("║ professor      ║ prof123   ║ leitorAcademico      ║");
print("║ auditor_user   ║ audit123  ║ auditor              ║");
print("║ analista       ║ anali123  ║ analistaRelatorios   ║");
print("╚════════════════╩═══════════╩══════════════════════╝");
print("");
