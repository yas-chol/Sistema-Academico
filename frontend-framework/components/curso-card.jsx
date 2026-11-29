export default function CursoCard({ curso }) {
  return (
    <div className="card">
      <h2>{curso.nome}</h2>

      <p><strong>ID:</strong> {curso.id}</p>

      <p><strong>Duração:</strong> {curso.duracao}</p>
    </div>
  );
}