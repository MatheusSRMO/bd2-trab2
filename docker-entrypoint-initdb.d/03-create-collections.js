// =============================================================================
// 03-create-collections.js
// Criação de coleções com JSON Schema Validation no banco "universidade"
//
// Coleções criadas:
//   - alunos       → Dados cadastrais dos alunos
//   - professores  → Dados cadastrais dos professores
//   - disciplinas  → Catálogo de disciplinas ofertadas
//   - matriculas   → Vínculo aluno ↔ disciplina (com nota e status)
// =============================================================================

db = db.getSiblingDB("universidade");

print("========================================");
print("  ETAPA 3: Criação de Coleções");
print("========================================");

// ---------------------------------------------------------------------------
// Coleção: alunos
// Validação: nome, email, matrícula (obrigatórios), curso, data_ingresso
// ---------------------------------------------------------------------------
db.createCollection("alunos", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["nome", "email", "matricula", "curso"],
      properties: {
        nome: {
          bsonType: "string",
          description: "Nome completo do aluno — obrigatório"
        },
        email: {
          bsonType: "string",
          pattern: "^.+@.+\\..+$",
          description: "E-mail institucional do aluno — obrigatório"
        },
        matricula: {
          bsonType: "string",
          description: "Número de matrícula único — obrigatório"
        },
        curso: {
          bsonType: "string",
          description: "Nome do curso — obrigatório"
        },
        data_ingresso: {
          bsonType: "date",
          description: "Data de ingresso na universidade"
        },
        ativo: {
          bsonType: "bool",
          description: "Indica se o aluno está com matrícula ativa"
        },
        telefone: {
          bsonType: "string",
          description: "Telefone de contato"
        }
      }
    }
  }
});

// Índice único na matrícula para evitar duplicatas
db.alunos.createIndex({ matricula: 1 }, { unique: true });
db.alunos.createIndex({ curso: 1 });
db.alunos.createIndex({ email: 1 }, { unique: true });

print("[OK] Coleção 'alunos' criada com validação e índices.");

// ---------------------------------------------------------------------------
// Coleção: professores
// Validação: nome, email, departamento (obrigatórios), titulação
// ---------------------------------------------------------------------------
db.createCollection("professores", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["nome", "email", "departamento"],
      properties: {
        nome: {
          bsonType: "string",
          description: "Nome completo do professor — obrigatório"
        },
        email: {
          bsonType: "string",
          pattern: "^.+@.+\\..+$",
          description: "E-mail institucional — obrigatório"
        },
        departamento: {
          bsonType: "string",
          description: "Departamento ao qual pertence — obrigatório"
        },
        titulacao: {
          enum: ["Graduado", "Especialista", "Mestre", "Doutor", "Pós-Doutor"],
          description: "Titulação acadêmica"
        },
        data_admissao: {
          bsonType: "date",
          description: "Data de admissão na universidade"
        },
        ativo: {
          bsonType: "bool",
          description: "Indica se o professor está ativo"
        }
      }
    }
  }
});

db.professores.createIndex({ email: 1 }, { unique: true });
db.professores.createIndex({ departamento: 1 });

print("[OK] Coleção 'professores' criada com validação e índices.");

// ---------------------------------------------------------------------------
// Coleção: disciplinas
// Validação: codigo, nome, carga_horaria, departamento (obrigatórios)
// ---------------------------------------------------------------------------
db.createCollection("disciplinas", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["codigo", "nome", "carga_horaria", "departamento"],
      properties: {
        codigo: {
          bsonType: "string",
          description: "Código da disciplina (ex: INF09292) — obrigatório"
        },
        nome: {
          bsonType: "string",
          description: "Nome da disciplina — obrigatório"
        },
        carga_horaria: {
          bsonType: "int",
          minimum: 15,
          maximum: 300,
          description: "Carga horária em horas — obrigatório (15-300)"
        },
        departamento: {
          bsonType: "string",
          description: "Departamento responsável — obrigatório"
        },
        ementa: {
          bsonType: "string",
          description: "Descrição da ementa da disciplina"
        },
        pre_requisitos: {
          bsonType: "array",
          items: { bsonType: "string" },
          description: "Lista de códigos de pré-requisitos"
        },
        professor_responsavel: {
          bsonType: "string",
          description: "E-mail do professor responsável"
        }
      }
    }
  }
});

db.disciplinas.createIndex({ codigo: 1 }, { unique: true });
db.disciplinas.createIndex({ departamento: 1 });

print("[OK] Coleção 'disciplinas' criada com validação e índices.");

// ---------------------------------------------------------------------------
// Coleção: matriculas
// Validação: aluno_matricula, disciplina_codigo, semestre, status, nota
// ---------------------------------------------------------------------------
db.createCollection("matriculas", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["aluno_matricula", "disciplina_codigo", "semestre", "status"],
      properties: {
        aluno_matricula: {
          bsonType: "string",
          description: "Matrícula do aluno — obrigatório"
        },
        disciplina_codigo: {
          bsonType: "string",
          description: "Código da disciplina — obrigatório"
        },
        semestre: {
          bsonType: "string",
          pattern: "^\\d{4}/[12]$",
          description: "Semestre no formato AAAA/S (ex: 2025/1) — obrigatório"
        },
        status: {
          enum: ["Cursando", "Aprovado", "Reprovado", "Trancado"],
          description: "Situação da matrícula — obrigatório"
        },
        nota: {
          bsonType: ["double", "int"],
          minimum: 0,
          maximum: 10,
          description: "Nota final (0.0 a 10.0)"
        },
        frequencia: {
          bsonType: ["double", "int"],
          minimum: 0,
          maximum: 100,
          description: "Percentual de frequência (0-100%)"
        },
        data_matricula: {
          bsonType: "date",
          description: "Data em que a matrícula foi realizada"
        }
      }
    }
  }
});

// Índice composto: um aluno não pode se matricular 2x na mesma disciplina no
// mesmo semestre
db.matriculas.createIndex(
  { aluno_matricula: 1, disciplina_codigo: 1, semestre: 1 },
  { unique: true }
);
db.matriculas.createIndex({ semestre: 1 });
db.matriculas.createIndex({ status: 1 });

print("[OK] Coleção 'matriculas' criada com validação e índices.");

print("");
print(">> Todas as coleções foram criadas com sucesso!");
print(">> Listando coleções do banco 'universidade':");
printjson(db.getCollectionNames());
print("");
