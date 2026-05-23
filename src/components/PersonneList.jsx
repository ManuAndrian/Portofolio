import "./PersonneList.css";

function PersonneList({ personnes }) {
  return (
    <ul className="personne-list">
      {personnes.map((p) => (
        <li key={p.id} className="personne-item">
          {p.prenom} {p.nom}
        </li>
      ))}
    </ul>
  );
}

export default PersonneList;