import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Team from "./pages/team";
import Annuaire from "./pages/annuaire";
import NotFound from "./pages/notFound";
import Header from "./components/header";
import Footer from "./components/footer";

function App() {
  // La mémoire de l'app : liste des employés
  const [users, setUsers] = useState([]);

  // La mémoire de l'app : chargement en cours ou pas
  const [loading, setLoading] = useState(true);

  const [team, setTeam] = useState(() => {
    // Recuperer les données de l'équipe depuis le localStorage lorsque l'application se charge au démarage
  const saved = localStorage.getItem('hrconnect-team')
  return saved ? JSON.parse(saved) : []
})

  // Au chargement de l'app, on va chercher les employés
  // useEffect pour faire l'appel API une seule fois au démarrage de l'application
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
        setLoading(false);
      });
  }, []);

  // Sauvegarde automatique chaque fois que team change
  useEffect(() => {
    localStorage.setItem('hrconnect-team', JSON.stringify(team))
  }, [team])

  // Ajouter un membre à l'équipe
  const addToTeam =(user) => {
    if(!team.find(member => member.id === user.id)){
      setTeam([...team, user])
    }
  } 

  // Supprimer un membre de l'équipe
  const removeFromTeam = (userId) => {
    setTeam(team.filter(member => member.id !== userId  ))
  }

  return(
    <BrowserRouter>
      <Header teamCount={team.length}/>
      <main>

        <Routes>
          <Route path="/" element={<Home users={users} loading={loading} />} />
          <Route path="/team" element={<Team team={team} removeFromTeam={removeFromTeam} />} />
          <Route path="/annuaire" element={<Annuaire users={users} loading={loading} team={team} addToTeam={addToTeam} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

      </main>
      <Footer />
    </BrowserRouter>
  )
}

export default App;