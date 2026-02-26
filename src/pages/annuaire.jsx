import { useState } from 'react'

export default function Annuaire({users, loading, team, addToTeam}) {
  // Etat local - recherche d'équipe par l'utilisateur
  const [searchTeam, setSearchTeam] = useState('')
  // Recherhe company + le tri
  const [searchCompany, setSearchCompany] = useState('')
  const [sort, setSort] = useState('default')

  if(loading){
    return <p>Chargement en cours ...</p>
  }

  // Filtrer les users par nom
  let filtred = users.filter(user => 
    user.name.toLowerCase().includes(searchTeam.toLowerCase())
  )

  // Filtrer les usres par company
  filtred = filtred.filter(user =>
    user.company.name.toLowerCase().includes(searchCompany.toLowerCase())
  )

  // Trie alphabétique
if(sort === 'asc'){
  filtred = [...filtred].sort((a, b) => a.name.localeCompare(b.name))
}

  return (
    // Affichage de l'annuaire avec barre de recherche et tri
    <div>
      <h1 className="home-hero">Annuaire</h1>
      <div className ="toolbar">
      <input 
        type = "text" placeholder="Recherche par nom.."
        value={searchTeam}
        // Mise à jour de l'état de recherche à chaque changement de saisie
        onChange={(e) => setSearchTeam(e.target.value)}
      />
      
      <input 
        type = "text" placeholder="Recherche par company.."
        value={searchCompany}
        // Maj de l'état de recherche à chaque changement de saisie
        onChange={(e) => setSearchCompany(e.target.value)}
      />

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="default">Tri par défaut</option>
          <option value="asc">Tri alphabétique</option>
        </select>
     </div>

      {/* Grille des cartes */}
      <div className="cards-grid">
      {filtred.map(user => {
        const isInTeam = team.some(member => member.id === user.id)
        return (
          // Carte utilisateur avec bouton de recrutement
          <div key={user.id}  className="card">
            <p>{user.name} - {user.company.name}</p>
            <button 
            className="btn-add"
            // Désactiver le bouton si l'utilisateur est déjà dans l'équipe
            onClick={() => addToTeam(user)} disabled={isInTeam}>
              {isInTeam ? "Déjà dans l'équipe" : "+ Recruter"}
            </button>
            
          </div>
        )
})}
      </div>
    </div>
  )
}
