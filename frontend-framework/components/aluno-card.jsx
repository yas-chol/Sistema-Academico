export default function AlunoCard({ aluno }) {
  return (
    <div className="card">
      <h2>{aluno.nome}</h2>
      <p><strong>ID:</strong> {aluno.id}</p>
      <p><strong>Curso:</strong> {aluno.curso}</p>
    </div>
  );
}