import { useState, useEffect } from 'react'
import './App.css'
import Track_item from './components/Track_item'

function App() {
  const [tracks, setTracks] = useState([])
  const [error, setError] = useState("")

  useEffect(() => {
    const FetchTracks = async () => {
      try {
        const resp = await fetch("https://kitek.ktkv.dev/songs.json")
        if (!resp.ok){
          throw new Error(err)
        }
        const data = await resp.json()
        setTracks(data)
      } catch (err) {
        console.error(err);
        setError(err)
      }
    }
    FetchTracks()
  }, [])
  console.log(tracks);
  
  return (
    <>
      <div className="container">
        <h1>🎵 Мой плейлист</h1>

        <div id="statsContainer" className="stats"></div>

        <ul id="tracksContainer" className="tracks-list">
          {tracks.map((trk, index) => (
            <Track_item {...trk.track} index={index} />
          ),)}
        </ul>
    </div>
    </>
  )
}

export default App
