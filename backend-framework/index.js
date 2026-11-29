import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

let alunos = [
  {
    id: 1,
    nome: "Ana Torres",
    curso: "Engenharia de Software"
  },
  {
    id: 2,
    nome: "Lidia Santos",
    curso: "Psicologia"
  },
  {
    id: 3,
    nome: "Thais Lopes",
    curso: "Publicidade e Propaganda"
  }
];

let cursos = [
  {
    id: 1,
    nome: "Engenharia de Software",
    duracao: "4 anos"
  },
  {
    id: 2,
    nome: "Psicologia",
    duracao: "4 anos"
  },
  {
    id: 3,
    nome: "Publicidade e Propaganda",
    duracao: "4 anos"
  }
];

let professores = [
  {
    id: 1,
    nome: "Vitoria Castro",
    area: "Banco de Dados"
  },
  {
    id: 2,
    nome: "Renata Santos",
    area: "Psicologia Clínica"
  },
  {
    id: 3,
    nome: "Sabrina Lira",
    area: "Marketing Digital"
  }
];

app.get("/", (req, res) => {
  res.send("API em funcionamento.");
});

app.get("/alunos", (req, res) => {
  res.json(alunos);
});

app.get("/alunos/:id", (req, res) => {
  const id = Number(req.params.id);
  const aluno = alunos.find((aluno) => aluno.id === id);

  if (!aluno) {
    return res.status(404).json({
      mensagem: "Aluno não encontrado"
    });
  }

  res.json(aluno);
});

app.post("/alunos", (req, res) => {
  const novoAluno = {
    id: alunos.length > 0
      ? Math.max(...alunos.map((aluno) => aluno.id)) + 1
      : 1,
    nome: req.body.nome,
    curso: req.body.curso
  };

  alunos.push(novoAluno);

  res.status(201).json({
    mensagem: "Aluno cadastrado com sucesso",
    aluno: novoAluno
  });
});

app.put("/alunos/:id", (req, res) => {
  const id = Number(req.params.id);
  const indice = alunos.findIndex((aluno) => aluno.id === id);

  if (indice === -1) {
    return res.status(404).json({
      mensagem: "Aluno não encontrado"
    });
  }

  alunos[indice] = {
    ...alunos[indice],
    nome: req.body.nome ?? alunos[indice].nome,
    curso: req.body.curso ?? alunos[indice].curso,
    id
  };

  res.json({
    mensagem: "Aluno atualizado com sucesso",
    aluno: alunos[indice]
  });
});

app.delete("/alunos/:id", (req, res) => {
  const id = Number(req.params.id);
  const indice = alunos.findIndex((aluno) => aluno.id === id);

  if (indice === -1) {
    return res.status(404).json({
      mensagem: "Aluno não encontrado"
    });
  }

  alunos.splice(indice, 1);

  res.json({
    mensagem: "Aluno removido com sucesso"
  });
});

app.get("/cursos", (req, res) => {
  res.json(cursos);
});

app.get("/cursos/:id", (req, res) => {
  const id = Number(req.params.id);
  const curso = cursos.find((curso) => curso.id === id);

  if (!curso) {
    return res.status(404).json({
      mensagem: "Curso não encontrado"
    });
  }

  res.json(curso);
});

app.post("/cursos", (req, res) => {
  const novoCurso = {
    id: cursos.length > 0
      ? Math.max(...cursos.map((curso) => curso.id)) + 1
      : 1,
    nome: req.body.nome,
    duracao: req.body.duracao
  };

  cursos.push(novoCurso);

  res.status(201).json({
    mensagem: "Curso cadastrado com sucesso",
    curso: novoCurso
  });
});

app.put("/cursos/:id", (req, res) => {
  const id = Number(req.params.id);
  const indice = cursos.findIndex((curso) => curso.id === id);

  if (indice === -1) {
    return res.status(404).json({
      mensagem: "Curso não encontrado"
    });
  }

  cursos[indice] = {
    ...cursos[indice],
    ...req.body,
    id
  };

  res.json({
    mensagem: "Curso atualizado com sucesso",
    curso: cursos[indice]
  });
});

app.get("/professores", (req, res) => {
  res.json(professores);
});

app.get("/professores/:id", (req, res) => {
  const id = Number(req.params.id);

  const professor = professores.find(
    (professor) => professor.id === id
  );

  if (!professor) {
    return res.status(404).json({
      mensagem: "Professor não encontrado"
    });
  }

  res.json(professor);
});

app.post("/professores", (req, res) => {
  const novoProfessor = {
    id: professores.length > 0
      ? Math.max(...professores.map((professor) => professor.id)) + 1
      : 1,
    nome: req.body.nome,
    area: req.body.area
  };

  professores.push(novoProfessor);

  res.status(201).json({
    mensagem: "Professor cadastrado com sucesso",
    professor: novoProfessor
  });
});

const PORTA = 3001;

app.listen(PORTA, () => {
  console.log(`Servidor rodando em http://localhost:${PORTA}`);
});