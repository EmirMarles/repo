import { AudioPlayer } from '../components/AudioPlayer'
import './App.css'
import { useState, useEffect } from 'react'
import AprilComeSheWill from './assets/audio/AprilComeSheWill.mp3'
import CoffeAndTv from './assets/audio/CoffeAndTv.mp3'
import AndaluciaPlays from './assets/audio/AndaluciaPlays.mp3'
// backgrounds 

import aprilBack from '../src/assets/fairy-forest.jpg'
import coffeeBack from '../src/assets/manchester-background.jpg'

function App() {

  const songs = [AprilComeSheWill, CoffeAndTv, AndaluciaPlays]
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentSongUrl, setCurrentSongUrl] = useState(songs[0])
  const [background, setBackground] = useState('../src/assets/fairy-forest.jpg')

  // useEffect(() => {
  //   const newBackground = currentSongUrl ===
  //     AprilComeSheWill
  //     ? `url(${aprilBack})`
  //     : `url(${coffeeBack})`
  //   console.log('changing background to the following thing:', newBackground)
  //   document.documentElement.style.setProperty('--background-cover', newBackground)
  // }, [currentSongUrl])

  return (
    <div className='page-layout'>
      <AudioPlayer
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
        currentSongUrl={currentSongUrl}
        setCurrentSongUrl={setCurrentSongUrl}
        songs={songs}
      ></AudioPlayer>
    </div>
  )
}

export default App
