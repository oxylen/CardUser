import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from "./Card"

const USERS = [
  {image: "https://xsgames.co/randomusers/avatar.php?g=male",
  pseudo: "Michel-Michel",
  email: "michelmichel@michel.fr",
  description: "bonjour moi c'est Michel-Michel, nom de famille : Michel"},
  {image: "https://xsgames.co/randomusers/assets/avatars/male/12.jpg",
  pseudo: "Michel",
  email: "michel@michel.fr",
  description: "bonjour moi c'est Michel, à ne pas confondre avec Michel-Michel"},
  {image: "https://xsgames.co/randomusers/assets/avatars/male/29.jpg",
  pseudo: "Michael-Michael",
  email: "michaelmichael@michel.fr",
  description: "bonjour moi c'est Michael-Michael, la version américaine, yee-haw"}
]

function App() {
  return (
    <>
      <h1>Liste des utilisateurs</h1>
      {USERS.map(user=>(
        <Card key={USERS.indexOf(user)} image={user.image} pseudo={user.pseudo} email={user.email} description={user.description}/>
      ))}
    </>
  )
}

export default App