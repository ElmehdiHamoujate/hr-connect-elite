import React from 'react'

export default function Home({ users, loading }) {

  if (loading) {
   return <p>Chargement...</p>
  }

  // .length = nmbre total d'employé 
  const totalUsers = users.length

  // Set = élimine les doublons, .size = compte les éléments unique
  const uniqueCompanies = new Set(users.map(u => u.company.name)).size

  // Même principe pour les villes
  const uniqueCities = new Set(users.map(u => u.address.city)).size

  return (
    <div className='home-hero'>
      <h1>Bienvenue sur HR-Connect Elite</h1>
      <p>Plateforme de gestion des talents mondiaux</p>

      {/* Statistiques global calculé depuis les données API */}
      <div className="stats">
        <div className="stat-card">
          <h2>{totalUsers}</h2>
          <p>Talents disponibles</p>
        </div>
        <div className="stat-card">
          <h2>{uniqueCompanies}</h2>
          <p>Entreprises</p>
        </div>
        <div className="stat-card">
          <h2>{uniqueCities}</h2>
          <p>Villes dans le monde</p>
        </div>
      </div>
    </div>
  )
}
