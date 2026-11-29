"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import ProfessorCard from "../../components/professor-card";

export default function Professores() {
  const [professores, setProfessores] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3001/professores")
      .then((resposta) => resposta.json())
      .then((dados) => setProfessores(dados))
      .catch((erro) => console.error("Erro ao buscar professores:", erro))
      .finally(() => setCarregando(false));
  }, []);

  return (
    <main className="list-page">
      <Link href="/">Voltar para o início</Link>

      <h1>Lista de Professores</h1>

      <p>Professores cadastrados no sistema acadêmico.</p>

      {carregando && <p>Carregando professores...</p>}

      {!carregando && professores.length === 0 && (
        <p>Nenhum professor encontrado.</p>
      )}

      <div className="cards-grid">
        {professores.map((professor) => (
          <ProfessorCard key={professor.id} professor={professor} />
        ))}
      </div>
    </main>
  );
}