"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import AlunoCard from "../../components/aluno-card";

export default function Alunos() {
  const [alunos, setAlunos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3001/alunos")
      .then((resposta) => resposta.json())
      .then((dados) => setAlunos(dados))
      .catch((erro) => console.error("Erro ao buscar alunos:", erro))
      .finally(() => setCarregando(false));
  }, []);

  return (
    <main className="list-page">
      <Link href="/">Voltar para o início</Link>
      <h1>Lista de Alunos</h1>
      <p>Alunos cadastrados no sistema acadêmico.</p>

      {carregando && <p>Carregando alunos...</p>}

      {!carregando && alunos.length === 0 && (
        <p>Nenhum aluno encontrado.</p>
      )}

      <div className="cards-grid">
        {alunos.map((aluno) => (
          <AlunoCard key={aluno.id} aluno={aluno} />
        ))}
      </div>
    </main>
  );
}