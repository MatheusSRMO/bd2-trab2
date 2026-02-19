// =============================================================================
// 01-create-roles.js
// Criação de papéis (roles) customizados no banco "universidade"
//
// Cenário: Sistema acadêmico universitário com controle de acesso granular.
//
// Roles criados:
//   - leitorAcademico    → Leitura em alunos, professores, disciplinas
//   - gestorAlunos       → CRUD em alunos e matrículas
//   - gestorDisciplinas  → CRUD em disciplinas e professores
//   - auditor            → Leitura em TODAS as coleções do banco
//   - analistaRelatorios → Aggregation + leitura em todas as coleções
// =============================================================================

// Troca para o banco "universidade" (criado implicitamente)
db = db.getSiblingDB("universidade");

print("========================================");
print("  ETAPA 1: Criação de Roles Customizados");
print("========================================");

// ---------------------------------------------------------------------------
// Role: leitorAcademico
// Permite apenas leitura em coleções acadêmicas básicas
// ---------------------------------------------------------------------------
db.createRole({
  role: "leitorAcademico",
  privileges: [
    {
      resource: { db: "universidade", collection: "alunos" },
      actions: ["find"]
    },
    {
      resource: { db: "universidade", collection: "professores" },
      actions: ["find"]
    },
    {
      resource: { db: "universidade", collection: "disciplinas" },
      actions: ["find"]
    }
  ],
  roles: []
});
print("[OK] Role 'leitorAcademico' criado com sucesso.");

// ---------------------------------------------------------------------------
// Role: gestorAlunos
// Permite CRUD completo em alunos e matrículas
// ---------------------------------------------------------------------------
db.createRole({
  role: "gestorAlunos",
  privileges: [
    {
      resource: { db: "universidade", collection: "alunos" },
      actions: ["find", "insert", "update", "remove"]
    },
    {
      resource: { db: "universidade", collection: "matriculas" },
      actions: ["find", "insert", "update", "remove"]
    }
  ],
  roles: []
});
print("[OK] Role 'gestorAlunos' criado com sucesso.");

// ---------------------------------------------------------------------------
// Role: gestorDisciplinas
// Permite CRUD completo em disciplinas e professores
// ---------------------------------------------------------------------------
db.createRole({
  role: "gestorDisciplinas",
  privileges: [
    {
      resource: { db: "universidade", collection: "disciplinas" },
      actions: ["find", "insert", "update", "remove"]
    },
    {
      resource: { db: "universidade", collection: "professores" },
      actions: ["find", "insert", "update", "remove"]
    }
  ],
  roles: []
});
print("[OK] Role 'gestorDisciplinas' criado com sucesso.");

// ---------------------------------------------------------------------------
// Role: auditor
// Leitura em TODAS as coleções do banco (acesso amplo, mas somente leitura)
// ---------------------------------------------------------------------------
db.createRole({
  role: "auditor",
  privileges: [
    {
      resource: { db: "universidade", collection: "" },
      actions: ["find", "listCollections", "collStats", "dbStats"]
    }
  ],
  roles: []
});
print("[OK] Role 'auditor' criado com sucesso.");

// ---------------------------------------------------------------------------
// Role: analistaRelatorios
// Leitura + aggregation em todas as coleções (para relatórios analíticos)
// ---------------------------------------------------------------------------
db.createRole({
  role: "analistaRelatorios",
  privileges: [
    {
      resource: { db: "universidade", collection: "" },
      actions: ["find", "listCollections", "collStats", "dbStats"]
    },
    {
      resource: { db: "universidade", collection: "alunos" },
      actions: ["find"]
    },
    {
      resource: { db: "universidade", collection: "matriculas" },
      actions: ["find"]
    },
    {
      resource: { db: "universidade", collection: "disciplinas" },
      actions: ["find"]
    },
    {
      resource: { db: "universidade", collection: "professores" },
      actions: ["find"]
    }
  ],
  roles: []
});
print("[OK] Role 'analistaRelatorios' criado com sucesso.");

print("");
print(">> Todos os roles customizados foram criados com sucesso!");
print(">> Listando roles do banco 'universidade':");
printjson(db.getRoles({ showPrivileges: true }));
print("");
