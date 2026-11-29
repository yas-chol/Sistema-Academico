"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import CursoCard from "../../components/curso-card";

export default function Cursos() {
  const [cursos, setCursos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3001/cursos")
      .then((resposta) => resposta.json())
      .then((dados) => setCursos(dados))
      .catch((erro) => console.error("Erro ao buscar cursos:", erro))
      .finally(() => setCarregando(false));
  }, []);

  return (
    <main className="list-page">
      <Link href="/">Voltar para o início</Link>

      <h1>Lista de Cursos</h1>

      <p>Cursos cadastrados no sistema acadêmico.</p>

      {carregando && <p>Carregando cursos...</p>}

      {!carregando && cursos.length === 0 && (
        <p>Nenhum curso encontrado.</p>
      )}

      <div className="cards-grid">
        {cursos.map((curso) => (
          <CursoCard key={curso.id} curso={curso} />
        ))}
      </div>
    </main>
  );
}