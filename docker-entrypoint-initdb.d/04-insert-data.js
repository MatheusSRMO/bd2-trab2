// =============================================================================
// 04-insert-data.js
// Ingestão automática de dados iniciais no banco "universidade"
//
// Dados inseridos:
//   - 10 professores (Departamentos: Informática, Matemática, Física)
//   - 12 disciplinas (com pré-requisitos e professores vinculados)
//   - 15 alunos (cursos: Ciência da Computação, Engenharia de Computação,
//                         Sistemas de Informação)
//   - 30 matrículas (com notas, status e frequência)
// =============================================================================

db = db.getSiblingDB("universidade");

print("========================================");
print("  ETAPA 4: Ingestão de Dados Iniciais");
print("========================================");

// ═══════════════════════════════════════════════════════════════════════════
// PROFESSORES
// ═══════════════════════════════════════════════════════════════════════════
print("[...] Inserindo professores...");

db.professores.insertMany([
  {
    nome: "Dr. Carlos Eduardo Silva",
    email: "carlos.silva@ufes.br",
    departamento: "Informática",
    titulacao: "Doutor",
    data_admissao: new Date("2010-03-15"),
    ativo: true
  },
  {
    nome: "Dra. Ana Beatriz Oliveira",
    email: "ana.oliveira@ufes.br",
    departamento: "Informática",
    titulacao: "Doutor",
    data_admissao: new Date("2012-08-01"),
    ativo: true
  },
  {
    nome: "Dr. Marcos Vinícius Costa",
    email: "marcos.costa@ufes.br",
    departamento: "Informática",
    titulacao: "Doutor",
    data_admissao: new Date("2015-02-20"),
    ativo: true
  },
  {
    nome: "Dra. Fernanda Rodrigues",
    email: "fernanda.rodrigues@ufes.br",
    departamento: "Informática",
    titulacao: "Pós-Doutor",
    data_admissao: new Date("2008-07-10"),
    ativo: true
  },
  {
    nome: "Dr. Roberto Almeida",
    email: "roberto.almeida@ufes.br",
    departamento: "Matemática",
    titulacao: "Doutor",
    data_admissao: new Date("2005-03-01"),
    ativo: true
  },
  {
    nome: "Dra. Juliana Martins",
    email: "juliana.martins@ufes.br",
    departamento: "Matemática",
    titulacao: "Doutor",
    data_admissao: new Date("2014-06-15"),
    ativo: true
  },
  {
    nome: "Dr. Paulo Henrique Souza",
    email: "paulo.souza@ufes.br",
    departamento: "Matemática",
    titulacao: "Mestre",
    data_admissao: new Date("2018-01-20"),
    ativo: true
  },
  {
    nome: "Dr. André Luiz Pereira",
    email: "andre.pereira@ufes.br",
    departamento: "Física",
    titulacao: "Doutor",
    data_admissao: new Date("2011-09-01"),
    ativo: true
  },
  {
    nome: "Dra. Camila Santos",
    email: "camila.santos@ufes.br",
    departamento: "Física",
    titulacao: "Pós-Doutor",
    data_admissao: new Date("2009-04-10"),
    ativo: true
  },
  {
    nome: "Dr. Ricardo Nascimento",
    email: "ricardo.nascimento@ufes.br",
    departamento: "Informática",
    titulacao: "Doutor",
    data_admissao: new Date("2020-02-01"),
    ativo: false
  }
]);

print("[OK] 10 professores inseridos.");

// ═══════════════════════════════════════════════════════════════════════════
// DISCIPLINAS
// ═══════════════════════════════════════════════════════════════════════════
print("[...] Inserindo disciplinas...");

db.disciplinas.insertMany([
  {
    codigo: "INF09292",
    nome: "Banco de Dados I",
    carga_horaria: NumberInt(60),
    departamento: "Informática",
    ementa: "Modelo relacional, SQL, normalização, transações e controle de concorrência.",
    pre_requisitos: [],
    professor_responsavel: "carlos.silva@ufes.br"
  },
  {
    codigo: "INF09293",
    nome: "Banco de Dados II",
    carga_horaria: NumberInt(60),
    departamento: "Informática",
    ementa: "Bancos NoSQL, MongoDB, indexação avançada, replicação e sharding.",
    pre_requisitos: ["INF09292"],
    professor_responsavel: "carlos.silva@ufes.br"
  },
  {
    codigo: "INF09100",
    nome: "Programação I",
    carga_horaria: NumberInt(90),
    departamento: "Informática",
    ementa: "Lógica de programação, tipos de dados, estruturas de controle e funções.",
    pre_requisitos: [],
    professor_responsavel: "ana.oliveira@ufes.br"
  },
  {
    codigo: "INF09101",
    nome: "Programação II",
    carga_horaria: NumberInt(90),
    departamento: "Informática",
    ementa: "Orientação a objetos, herança, polimorfismo, tratamento de exceções.",
    pre_requisitos: ["INF09100"],
    professor_responsavel: "ana.oliveira@ufes.br"
  },
  {
    codigo: "INF09200",
    nome: "Estruturas de Dados",
    carga_horaria: NumberInt(60),
    departamento: "Informática",
    ementa: "Listas, pilhas, filas, árvores, grafos e tabelas hash.",
    pre_requisitos: ["INF09101"],
    professor_responsavel: "marcos.costa@ufes.br"
  },
  {
    codigo: "INF09300",
    nome: "Engenharia de Software",
    carga_horaria: NumberInt(60),
    departamento: "Informática",
    ementa: "Processos de desenvolvimento, requisitos, UML, testes e qualidade.",
    pre_requisitos: ["INF09101"],
    professor_responsavel: "fernanda.rodrigues@ufes.br"
  },
  {
    codigo: "INF09400",
    nome: "Redes de Computadores",
    carga_horaria: NumberInt(60),
    departamento: "Informática",
    ementa: "Modelo OSI/TCP-IP, protocolos, roteamento e segurança de redes.",
    pre_requisitos: [],
    professor_responsavel: "marcos.costa@ufes.br"
  },
  {
    codigo: "INF09500",
    nome: "Inteligência Artificial",
    carga_horaria: NumberInt(60),
    departamento: "Informática",
    ementa: "Busca, representação do conhecimento, aprendizado de máquina.",
    pre_requisitos: ["INF09200"],
    professor_responsavel: "fernanda.rodrigues@ufes.br"
  },
  {
    codigo: "MAT01100",
    nome: "Cálculo I",
    carga_horaria: NumberInt(90),
    departamento: "Matemática",
    ementa: "Limites, derivadas, integrais e aplicações.",
    pre_requisitos: [],
    professor_responsavel: "roberto.almeida@ufes.br"
  },
  {
    codigo: "MAT01200",
    nome: "Álgebra Linear",
    carga_horaria: NumberInt(60),
    departamento: "Matemática",
    ementa: "Vetores, matrizes, sistemas lineares, autovalores e autovetores.",
    pre_requisitos: [],
    professor_responsavel: "juliana.martins@ufes.br"
  },
  {
    codigo: "MAT01300",
    nome: "Probabilidade e Estatística",
    carga_horaria: NumberInt(60),
    departamento: "Matemática",
    ementa: "Probabilidade, variáveis aleatórias, distribuições e inferência.",
    pre_requisitos: ["MAT01100"],
    professor_responsavel: "paulo.souza@ufes.br"
  },
  {
    codigo: "FIS01100",
    nome: "Física I",
    carga_horaria: NumberInt(90),
    departamento: "Física",
    ementa: "Mecânica clássica: cinemática, dinâmica, energia e momento.",
    pre_requisitos: ["MAT01100"],
    professor_responsavel: "andre.pereira@ufes.br"
  }
]);

print("[OK] 12 disciplinas inseridas.");

// ═══════════════════════════════════════════════════════════════════════════
// ALUNOS
// ═══════════════════════════════════════════════════════════════════════════
print("[...] Inserindo alunos...");

db.alunos.insertMany([
  {
    nome: "Lucas Ferreira Lima",
    email: "lucas.lima@edu.ufes.br",
    matricula: "2022101001",
    curso: "Ciência da Computação",
    data_ingresso: new Date("2022-03-01"),
    ativo: true,
    telefone: "(27) 99901-0001"
  },
  {
    nome: "Mariana Souza Costa",
    email: "mariana.costa@edu.ufes.br",
    matricula: "2022101002",
    curso: "Ciência da Computação",
    data_ingresso: new Date("2022-03-01"),
    ativo: true,
    telefone: "(27) 99901-0002"
  },
  {
    nome: "Pedro Henrique Alves",
    email: "pedro.alves@edu.ufes.br",
    matricula: "2022101003",
    curso: "Ciência da Computação",
    data_ingresso: new Date("2022-03-01"),
    ativo: true,
    telefone: "(27) 99901-0003"
  },
  {
    nome: "Isabela Rocha Santos",
    email: "isabela.santos@edu.ufes.br",
    matricula: "2023101004",
    curso: "Ciência da Computação",
    data_ingresso: new Date("2023-03-01"),
    ativo: true,
    telefone: "(27) 99901-0004"
  },
  {
    nome: "Gabriel Martins Oliveira",
    email: "gabriel.oliveira@edu.ufes.br",
    matricula: "2023101005",
    curso: "Ciência da Computação",
    data_ingresso: new Date("2023-03-01"),
    ativo: true,
    telefone: "(27) 99901-0005"
  },
  {
    nome: "Larissa Pereira Dias",
    email: "larissa.dias@edu.ufes.br",
    matricula: "2022102001",
    curso: "Engenharia de Computação",
    data_ingresso: new Date("2022-03-01"),
    ativo: true,
    telefone: "(27) 99902-0001"
  },
  {
    nome: "Rafael Silva Nascimento",
    email: "rafael.nascimento@edu.ufes.br",
    matricula: "2022102002",
    curso: "Engenharia de Computação",
    data_ingresso: new Date("2022-03-01"),
    ativo: true,
    telefone: "(27) 99902-0002"
  },
  {
    nome: "Beatriz Cardoso Ribeiro",
    email: "beatriz.ribeiro@edu.ufes.br",
    matricula: "2023102003",
    curso: "Engenharia de Computação",
    data_ingresso: new Date("2023-03-01"),
    ativo: true,
    telefone: "(27) 99902-0003"
  },
  {
    nome: "Thiago Mendes Araújo",
    email: "thiago.araujo@edu.ufes.br",
    matricula: "2023102004",
    curso: "Engenharia de Computação",
    data_ingresso: new Date("2023-03-01"),
    ativo: false,
    telefone: "(27) 99902-0004"
  },
  {
    nome: "Amanda Lopes Barbosa",
    email: "amanda.barbosa@edu.ufes.br",
    matricula: "2024102005",
    curso: "Engenharia de Computação",
    data_ingresso: new Date("2024-03-01"),
    ativo: true,
    telefone: "(27) 99902-0005"
  },
  {
    nome: "Felipe Gomes Teixeira",
    email: "felipe.teixeira@edu.ufes.br",
    matricula: "2022103001",
    curso: "Sistemas de Informação",
    data_ingresso: new Date("2022-03-01"),
    ativo: true,
    telefone: "(27) 99903-0001"
  },
  {
    nome: "Juliana Moreira Pinto",
    email: "juliana.pinto@edu.ufes.br",
    matricula: "2023103002",
    curso: "Sistemas de Informação",
    data_ingresso: new Date("2023-03-01"),
    ativo: true,
    telefone: "(27) 99903-0002"
  },
  {
    nome: "Diego Fernandes Ramos",
    email: "diego.ramos@edu.ufes.br",
    matricula: "2023103003",
    curso: "Sistemas de Informação",
    data_ingresso: new Date("2023-03-01"),
    ativo: true,
    telefone: "(27) 99903-0003"
  },
  {
    nome: "Carolina Vieira Machado",
    email: "carolina.machado@edu.ufes.br",
    matricula: "2024103004",
    curso: "Sistemas de Informação",
    data_ingresso: new Date("2024-03-01"),
    ativo: true,
    telefone: "(27) 99903-0004"
  },
  {
    nome: "Bruno Castro Azevedo",
    email: "bruno.azevedo@edu.ufes.br",
    matricula: "2024103005",
    curso: "Sistemas de Informação",
    data_ingresso: new Date("2024-03-01"),
    ativo: true,
    telefone: "(27) 99903-0005"
  }
]);

print("[OK] 15 alunos inseridos.");

// ═══════════════════════════════════════════════════════════════════════════
// MATRÍCULAS
// ═══════════════════════════════════════════════════════════════════════════
print("[...] Inserindo matrículas...");

db.matriculas.insertMany([
  // --- Semestre 2024/1 (concluído) ---
  {
    aluno_matricula: "2022101001",
    disciplina_codigo: "INF09292",
    semestre: "2024/1",
    status: "Aprovado",
    nota: 8.5,
    frequencia: 92.0,
    data_matricula: new Date("2024-03-01")
  },
  {
    aluno_matricula: "2022101001",
    disciplina_codigo: "MAT01100",
    semestre: "2024/1",
    status: "Aprovado",
    nota: 7.0,
    frequencia: 88.0,
    data_matricula: new Date("2024-03-01")
  },
  {
    aluno_matricula: "2022101002",
    disciplina_codigo: "INF09100",
    semestre: "2024/1",
    status: "Aprovado",
    nota: 9.2,
    frequencia: 95.0,
    data_matricula: new Date("2024-03-01")
  },
  {
    aluno_matricula: "2022101002",
    disciplina_codigo: "MAT01100",
    semestre: "2024/1",
    status: "Reprovado",
    nota: 4.5,
    frequencia: 70.0,
    data_matricula: new Date("2024-03-01")
  },
  {
    aluno_matricula: "2022101003",
    disciplina_codigo: "INF09100",
    semestre: "2024/1",
    status: "Aprovado",
    nota: 6.8,
    frequencia: 82.0,
    data_matricula: new Date("2024-03-01")
  },
  {
    aluno_matricula: "2022102001",
    disciplina_codigo: "MAT01100",
    semestre: "2024/1",
    status: "Aprovado",
    nota: 8.0,
    frequencia: 90.0,
    data_matricula: new Date("2024-03-01")
  },
  {
    aluno_matricula: "2022102001",
    disciplina_codigo: "FIS01100",
    semestre: "2024/1",
    status: "Aprovado",
    nota: 7.5,
    frequencia: 85.0,
    data_matricula: new Date("2024-03-01")
  },
  {
    aluno_matricula: "2022102002",
    disciplina_codigo: "INF09100",
    semestre: "2024/1",
    status: "Aprovado",
    nota: 9.0,
    frequencia: 96.0,
    data_matricula: new Date("2024-03-01")
  },
  {
    aluno_matricula: "2022103001",
    disciplina_codigo: "INF09292",
    semestre: "2024/1",
    status: "Aprovado",
    nota: 7.8,
    frequencia: 88.0,
    data_matricula: new Date("2024-03-01")
  },
  {
    aluno_matricula: "2022103001",
    disciplina_codigo: "INF09300",
    semestre: "2024/1",
    status: "Trancado",
    nota: 0.0,
    frequencia: 30.0,
    data_matricula: new Date("2024-03-01")
  },

  // --- Semestre 2024/2 (concluído) ---
  {
    aluno_matricula: "2022101001",
    disciplina_codigo: "INF09293",
    semestre: "2024/2",
    status: "Aprovado",
    nota: 9.0,
    frequencia: 94.0,
    data_matricula: new Date("2024-08-01")
  },
  {
    aluno_matricula: "2022101001",
    disciplina_codigo: "INF09200",
    semestre: "2024/2",
    status: "Aprovado",
    nota: 8.2,
    frequencia: 90.0,
    data_matricula: new Date("2024-08-01")
  },
  {
    aluno_matricula: "2022101002",
    disciplina_codigo: "INF09101",
    semestre: "2024/2",
    status: "Aprovado",
    nota: 8.8,
    frequencia: 93.0,
    data_matricula: new Date("2024-08-01")
  },
  {
    aluno_matricula: "2022101002",
    disciplina_codigo: "MAT01100",
    semestre: "2024/2",
    status: "Aprovado",
    nota: 6.5,
    frequencia: 80.0,
    data_matricula: new Date("2024-08-01")
  },
  {
    aluno_matricula: "2023101004",
    disciplina_codigo: "INF09100",
    semestre: "2024/2",
    status: "Aprovado",
    nota: 7.5,
    frequencia: 87.0,
    data_matricula: new Date("2024-08-01")
  },
  {
    aluno_matricula: "2023101005",
    disciplina_codigo: "INF09100",
    semestre: "2024/2",
    status: "Reprovado",
    nota: 3.8,
    frequencia: 60.0,
    data_matricula: new Date("2024-08-01")
  },
  {
    aluno_matricula: "2023102003",
    disciplina_codigo: "MAT01200",
    semestre: "2024/2",
    status: "Aprovado",
    nota: 8.7,
    frequencia: 91.0,
    data_matricula: new Date("2024-08-01")
  },
  {
    aluno_matricula: "2023103002",
    disciplina_codigo: "INF09292",
    semestre: "2024/2",
    status: "Aprovado",
    nota: 7.2,
    frequencia: 85.0,
    data_matricula: new Date("2024-08-01")
  },
  {
    aluno_matricula: "2023103003",
    disciplina_codigo: "INF09100",
    semestre: "2024/2",
    status: "Aprovado",
    nota: 8.0,
    frequencia: 89.0,
    data_matricula: new Date("2024-08-01")
  },
  {
    aluno_matricula: "2022102002",
    disciplina_codigo: "INF09101",
    semestre: "2024/2",
    status: "Aprovado",
    nota: 7.9,
    frequencia: 86.0,
    data_matricula: new Date("2024-08-01")
  },

  // --- Semestre 2025/1 (em andamento) ---
  {
    aluno_matricula: "2022101001",
    disciplina_codigo: "INF09500",
    semestre: "2025/1",
    status: "Cursando",
    nota: 0.0,
    frequencia: 100.0,
    data_matricula: new Date("2025-03-01")
  },
  {
    aluno_matricula: "2022101001",
    disciplina_codigo: "INF09300",
    semestre: "2025/1",
    status: "Cursando",
    nota: 0.0,
    frequencia: 95.0,
    data_matricula: new Date("2025-03-01")
  },
  {
    aluno_matricula: "2022101002",
    disciplina_codigo: "INF09200",
    semestre: "2025/1",
    status: "Cursando",
    nota: 0.0,
    frequencia: 90.0,
    data_matricula: new Date("2025-03-01")
  },
  {
    aluno_matricula: "2023101004",
    disciplina_codigo: "INF09101",
    semestre: "2025/1",
    status: "Cursando",
    nota: 0.0,
    frequencia: 88.0,
    data_matricula: new Date("2025-03-01")
  },
  {
    aluno_matricula: "2023101005",
    disciplina_codigo: "INF09100",
    semestre: "2025/1",
    status: "Cursando",
    nota: 0.0,
    frequencia: 75.0,
    data_matricula: new Date("2025-03-01")
  },
  {
    aluno_matricula: "2024102005",
    disciplina_codigo: "INF09100",
    semestre: "2025/1",
    status: "Cursando",
    nota: 0.0,
    frequencia: 100.0,
    data_matricula: new Date("2025-03-01")
  },
  {
    aluno_matricula: "2024102005",
    disciplina_codigo: "MAT01100",
    semestre: "2025/1",
    status: "Cursando",
    nota: 0.0,
    frequencia: 92.0,
    data_matricula: new Date("2025-03-01")
  },
  {
    aluno_matricula: "2024103004",
    disciplina_codigo: "INF09100",
    semestre: "2025/1",
    status: "Cursando",
    nota: 0.0,
    frequencia: 97.0,
    data_matricula: new Date("2025-03-01")
  },
  {
    aluno_matricula: "2024103005",
    disciplina_codigo: "MAT01100",
    semestre: "2025/1",
    status: "Cursando",
    nota: 0.0,
    frequencia: 85.0,
    data_matricula: new Date("2025-03-01")
  },
  {
    aluno_matricula: "2022103001",
    disciplina_codigo: "INF09293",
    semestre: "2025/1",
    status: "Cursando",
    nota: 0.0,
    frequencia: 90.0,
    data_matricula: new Date("2025-03-01")
  }
]);

print("[OK] 30 matrículas inseridas.");

// ═══════════════════════════════════════════════════════════════════════════
// RESUMO FINAL
// ═══════════════════════════════════════════════════════════════════════════
print("");
print("╔═══════════════════════════════════════════════════╗");
print("║       RESUMO DA INGESTÃO DE DADOS                ║");
print("╠═══════════════════╦═══════════════════════════════╣");
print("║ Coleção           ║ Documentos inseridos          ║");
print("╠═══════════════════╬═══════════════════════════════╣");

var colecoes = ["professores", "disciplinas", "alunos", "matriculas"];
colecoes.forEach(function(col) {
  var count = db.getCollection(col).countDocuments({});
  var padding = " ".repeat(30 - String(count).length);
  print("║ " + col + " ".repeat(18 - col.length) + "║ " + count + padding + "║");
});

print("╚═══════════════════╩═══════════════════════════════╝");
print("");
print(">> Ingestão de dados concluída com sucesso!");
print(">> O banco 'universidade' está pronto para uso.");
print("");
