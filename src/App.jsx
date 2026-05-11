import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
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

  return (
    <>
      {USERS.length > 0 ? <h1>Liste des utilisateurs</h1> : <h1>Aucun utilisateur à afficher</h1>}
      {USERS.length > 0 && <p>Il y a {USERS.length} utilisateurs inscrits</p>}
      {USERS.map((user,index)=>{
        return (
          <Card 
            key={index} 
            user={user} 
          />)
      })}
    </>
  )
}

export default App