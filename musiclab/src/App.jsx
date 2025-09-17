import { useState, useEffect } from 'react'
import './App.css'
import Track_item from './components/Track_item'

function App() {
  const [tracks, setTracks] = useState([])
  const [error, setError] = useState("")
  var long = 0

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

  function msToTime(duration) {
        var milliseconds = parseInt((duration%1000)/100)
            , seconds = parseInt((duration/1000)%60)
            , minutes = parseInt((duration/(1000*60))%60)
            , hours = parseInt((duration/(1000*60*60)));

        // hours = (hours < 10) ? "0" + hours : hours;
        minutes = (minutes < 10) ? "0" + minutes : minutes;
        seconds = (seconds < 10) ? "0" + seconds : seconds;

        return hours + " ч " + minutes + " минут ";
    }


  const sLong = tracks.reduce((all, v2) => all+v2.track.duration_ms, 0)

  return (
    <>
      <div className="container">
        <h1>🎵 Мой плейлист</h1>

        <div id="statsContainer" className="stats">
          <span>Всего песен: {tracks.length}</span>
          <span>Общая длительность: {msToTime(sLong)}
          </span>
        </div>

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
