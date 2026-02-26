import React from 'react'

export default function Team({team, removeFromTeam, }) {
  return (
    <div>
      <h1 className="home-hero">My Team</h1>
      {team.length === 0 ? (
        <p>Personne dans l'équipe.Recrutez des talents !</p>
      ) : (
        /* Grille des cartes CSS; */
      <div className="cards-grid">
        {team.map(user => (
          // Vérifie si le user est dans l'équipe pour afficher le bouton de suppression
          <div key={user.id} className="card">
            <p>{user.name} - {user.company.name}</p>
            <button 
            className="btn-remove"
            onClick={() => removeFromTeam(user.id)}>Retirer de l'équipe</button>
          </div>
        ))}
      </div>
      )}
    </div>
  )
}
