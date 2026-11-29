export default function ProfessorCard({ professor }) {
  return (
    <div className="card">
      <h2>{professor.nome}</h2>

      <p><strong>ID:</strong> {professor.id}</p>

      <p><strong>Área:</strong> {professor.area}</p>
    </div>
  );
}