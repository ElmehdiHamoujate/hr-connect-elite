import { Link } from "react-router-dom";
// Composant Header pour l'application affichant le titre et la navigation
export default function Header({ teamCount }) {
  return (
    <header>
        <h1>HR Connect Elite</h1>
        <nav>
            <Link to="/">Home</Link>
            <Link to="/team">
              Team {teamCount > 0 && <span>({teamCount})</span>}
            </Link>
            <Link to="/annuaire">Annuaire</Link>
        </nav>
      
    </header>
  )
}
