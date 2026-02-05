import './AudioPlayer.css'
import AplilComeCover from '../src/assets/SoundsSilence.jpg'
import CoffeAndTvCover from '../src/assets/coffeandtvimage.jpg'

import pauseButton from '../src/assets/pause-icon.svg'
import continueButton from '../src/assets/caret-right-outline-icon.png'
import nextButton from '../src/assets/line-angle-right-icon.svg'
import previousButton from '../src/assets/line-angle-left-icon.svg'
import { useEffect, useRef, useState } from 'react'

import statue from '../src/assets/AprilComeSheWill/ov_statue.webp'
import { songProps } from '../constants/songProps'

export function AudioPlayer({
    isPlaying,
    setIsPlaying,
    currentSongUrl,
    setCurrentSongUrl,
    songs,
}) {

    const props = songProps;

    const [duration, setDuration] = useState(0)
    const [progress, setProgress] = useState(0)
    const [songObject, setSongObject] = useState(songProps[0])
    const [isPaused, setIsPaused] = useState(false)

    const audioRef = useRef(null)

    // CHANGE THE BACKGROUND 

    useEffect(() => {
        const newBackgroundCover = songObject.background
        console.log('setting a new background:', newBackgroundCover)
        document.documentElement.style.setProperty('--background-cover', newBackgroundCover)
    }, [currentSongUrl])


    const handlePlay = () => {
        if (isPlaying) {
            setIsPlaying(false)
        }
        else {
            setIsPlaying(true)
        }
    }

    const setNextSong = () => {
        const currentSong = currentSongUrl
        let index = 0
        for (let i = 0; i < songs.length; i++) {
            if (currentSong === songs[i]) {
                index = i
            }
        }
        if (index !== songs.length - 1) {
            setCurrentSongUrl(songs[index + 1])
            setSongObject(songProps[index + 1])
        }
        if (index === songs.length - 1) {
            setCurrentSongUrl(songs[0])
            setSongObject(songProps[0])
        }
    }

    const setPrevSong = () => {
        const currentSong = currentSongUrl
        let index = 0
        for (let i = 0; i < songs.length; i++) {
            if (currentSong === songs[i]) {
                index = i
            }
        }
        if (index !== 0) {
            setCurrentSongUrl(songs[index - 1])
            setSongObject(songProps[index - 1])
        }
        if (index === 0) {
            setCurrentSongUrl(songs[songs.length - 1])
            setSongObject(songProps[songs.length - 1])
        }
    }

    // CREATING AUDIO REF //

    useEffect(() => {
        audioRef.current = new Audio()
        const audio = audioRef.current
        console.log('current song url:', currentSongUrl)

        const handleAudioEnd = () => setIsPlaying(false)

        audio.addEventListener('ended', handleAudioEnd)

        audio.addEventListener('loadedmetadata', () => {
            setDuration(audio.duration)
        })

        audio.addEventListener('timeupdate', () => {
            setProgress(audio.currentTime)
        })

        return () => {
            audio.pause()
            audio.removeEventListener('ended', handleAudioEnd)
        }
    }, [setIsPlaying])

    // updating source song when changing song url

    useEffect(() => {
        if (!audioRef.current || !currentSongUrl) return

        audioRef.current.src = currentSongUrl
        audioRef.current.load()
        setProgress(0);

        if (isPlaying) {
            audioRef.current.play().catch(() => { })
        }
    }, [currentSongUrl, isPlaying])

    // PLAY - PAUSE 

    useEffect(() => {
        if (!audioRef.current) return
        if (isPlaying) {
            audioRef.current.play().catch(() => { })
            setIsPaused(false)
        } else {
            audioRef.current.pause()
            setIsPaused(true)
        }
    }, [isPlaying])

    const handleSeek = (e) => {
        const time = Number(e.target.value)
        audioRef.current.currentTime = time
        setProgress(time)
    }
    return (
        <div className="main">
            {songObject.songName === 'April Come She Will'
                ? <h3 className="song-name" style={{ color: 'white' }}>{songObject.songName}</h3>
                : <h3 className="song-name">{songObject.songName}</h3>
            }
            <div className="audio-container">
                <div className="audio-cover">
                    <img src={songObject.cover} alt="" />
                </div>
                <div className="progress">
                    <input
                        type="range"
                        min="0"
                        max={duration || 0}
                        value={progress}
                        onChange={handleSeek}
                        width={100}
                    />
                </div>
                <div className="buttons">
                    <img onClick={setPrevSong} src={previousButton} alt="moving-button" />
                    {isPlaying
                        ? <img onClick={handlePlay} src={pauseButton} alt="pause-button" />
                        : <img onClick={handlePlay} src={continueButton} alt="continue-button" />
                    }
                    <img onClick={setNextSong} src={nextButton} alt="moving-button" />
                </div>
            </div>
            {!isPaused && (
                <div className="song-props">
                    <img src={songObject.props[1]} alt="" className="left-up" style={{"--i": 1}}/>
                    <img src={songObject.props[2]} alt="" className="right-up" style={{"--i": 2}}/>
                    <img src={songObject.props[3]} alt="" className="left-down" style={{"--i": 3}}/>
                    <img src={songObject.props[0]} alt="" className="right-down" style={{"--i": 0}}/>
                    {/* experiment */}
                    {/* <img src={songObject.props[0]} alt="" className="right-down" style={{"--i": 4}}/>
                    <img src={songObject.props[0]} alt="" className="right-down" style={{"--i": 5}}/>
                    <img src={songObject.props[0]} alt="" className="right-down" style={{"--i": 6}}/>
                    <img src={songObject.props[0]} alt="" className="right-down" style={{"--i": 7}}/> */}
                </div>
            )}
        </div>

    )
}