// April Come She Will
import aprilCover from '../src/assets/SoundsSilence.jpg'

import manStatue from '../src/assets/AprilComeSheWill/man_statue.webp'
import ovStatue from '../src/assets/AprilComeSheWill/ov_statue.webp'
import sheepStatue from '../src/assets/AprilComeSheWill/sheep_statue.webp'
import aprilBackground from '../src/assets/fairy-forest.jpg'
import clock from '../src/assets/AprilComeSheWill/clock.webp'
import flowers from '../src/assets/AprilComeSheWill/flowers.webp'
import honig from '../src/assets/AprilComeSheWill/honig.webp'

// Coffe and TV

import coffeeCover from '../src/assets/coffeandtvimage.jpg'

// import cigs from '../src/assets/CoffeAndTv/cigarettes.webp'
import marlboro from '../src/assets/CoffeAndTv/marlboro.webp'
import knife from '../src/assets/CoffeAndTv/knife.webp'
import coffee from '../src/assets/CoffeAndTv/coffee.webp'
import tv from '../src/assets/CoffeAndTv/tv.webp'
import cassette from '../src/assets/CoffeAndTv/cassette.webp'
// import coffeeBackground from '../src/assets/manchester-background.jpg'
import coffeeBackground from '../src/assets/newManchesterbackground.jpg'

// Andalucia Plays

import andaluciaCover from '../src/assets/andaluciaCover.jpg'
import casa from '../src/assets/AndaluciaPlays/casa.webp'
import lemons from '../src/assets/AndaluciaPlays/lemons.webp'
import polaroid from '../src/assets/AndaluciaPlays/polaroid.webp'
import andaluciaBackground from '../src/assets/andaluciaBackground.jpg'
import seashell from '../src/assets/AndaluciaPlays/seashell.webp'
import olives from '../src/assets/AndaluciaPlays/olives.webp'
import pomegranate from '../src/assets/AndaluciaPlays/pomegranate.webp'

export const songProps = [
    {
        songName: "April Come She Will",
        props: [clock, manStatue, ovStatue, sheepStatue, honig, flowers],
        cover : aprilCover,
        background: `url(${aprilBackground})`
    },
    {
        songName: "Coffee And TV",
        props: [coffee, tv, marlboro, cassette, knife],
        cover: coffeeCover,
        background: `url(${coffeeBackground})`
    },
    {
        songName: "Andalucia Plays",
        props: [pomegranate, seashell, lemons, olives, polaroid, pomegranate],
        cover: andaluciaCover,
        background : `url(${andaluciaBackground})`
    }
]