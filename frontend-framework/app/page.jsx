import Link from "next/link";

export default function Home() {
  return (
    <div className="app-shell">
      <main className="landing-main">
        <h1>Sistema Acadêmico</h1>

        <p>Consulta e gerenciamento de informações acadêmicas.</p>

        <div className="areas">
          <Link href="/alunos" className="area-button">
            Alunos
          </Link>

          <Link href="/cursos" className="area-button">
            Cursos
          </Link>

          <Link href="/professores" className="area-button">
            Professores
          </Link>
        </div>
      </main>
    </div>
  );
}