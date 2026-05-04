import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from "./Card"

const USER1 = {
  image: "https://xsgames.co/randomusers/avatar.php?g=male",
  pseudo: "Michel-Michel",
  email: "michelmichel@michel.fr",
  description: "bonjour moi c'est Michel-Michel, nom de famille : Michel"
}

const USER2 = {
  image: "https://xsgames.co/randomusers/assets/avatars/male/12.jpg",
  pseudo: "Michel",
  email: "michel@michel.fr",
  description: "bonjour moi c'est Michel, à ne pas confondre avec Michel-Michel"
}

const USER3 = {
  image: "https://xsgames.co/randomusers/assets/avatars/male/29.jpg",
  pseudo: "Michael-Michael",
  email: "michaelmichael@michel.fr",
  description: "bonjour moi c'est Michael-Michael, la version américaine, yee-haw"
}

function App() {
  return (
    <>
      <h1>Liste des utilisateurs</h1>
      <Card image={USER1.image} pseudo={USER1.pseudo} email={USER1.email} description={USER1.description}/>
      <Card image={USER2.image} pseudo={USER2.pseudo} email={USER2.email} description={USER2.description}/>
      <Card image={USER3.image} pseudo={USER3.pseudo} email={USER3.email} description={USER3.description}/>
    </>
  )
}

export default App