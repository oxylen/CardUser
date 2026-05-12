import { useState } from 'react'
import './App.css'
import Card from "./Card"

const USERS = [
  {
  image: "https://xsgames.co/randomusers/avatar.php?g=male",
  pseudo: "Michel-Michel",
  email: "michelmichel@michel.fr",
  description: "bonjour moi c'est Michel-Michel, nom de famille : Michel",
  sexe: "homme"
  },
  {image: "https://xsgames.co/randomusers/assets/avatars/male/12.jpg",
  pseudo: "Michel",
  email: "michel@michel.fr",
  description: "bonjour moi c'est Michel, à ne pas confondre avec Michel-Michel",
  sexe: "femme"},
  {image: "https://xsgames.co/randomusers/assets/avatars/male/29.jpg",
  pseudo: "Michael-Michael",
  email: "michaelmichael@michel.fr",
  description: "bonjour moi c'est Michael-Michael, la version américaine, yee-haw",
  sexe: "non-binaire"}
]

function App() {
  const [search, setSearch] = useState('')
  const USERS_LIST = USERS.filter(element =>{
    if(!element.pseudo.includes(search)){
      return false
    } else{
      return true
    }
  })

  return (
    <>
      {USERS.length > 0 ? <h1>Liste des utilisateurs</h1> : <h1>Aucun utilisateur à afficher</h1>}
      {USERS.length > 0 && <p>Il y a {USERS.length} utilisateurs inscrits</p>}
      <input type="text" placeholder="entrer le nom d'un utilisateur" onChange={event => setSearch(event.target.value)}/>
      {USERS_LIST.map((user,index)=>{
        return (
            <Card 
              key={index} 
              user={user} 
            />
        )
      })}
    </>
  )
}

export default App