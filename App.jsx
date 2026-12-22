import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App(){
  return (
    <div>
      <h2> welcome to react</h2>
      <p>hello react</p>
      <img src="https://kyrosports.com/wp-content/uploads/2020/01/kl-rahul-india-kyro-sports.jpg" width="300" height="200" alt="hero" /><br></br>
      <a href="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKeXsmWwGuuiCp8J6-BKo4W9hc3lIo61MV54zZfuGMc0BmgZwegVTGz1vW&s=10">click here</a> <br></br>
      <h1> Hii{element}</h1>
    </div>
  )
}
export default App
const element = <h1>Rahul</h1>
