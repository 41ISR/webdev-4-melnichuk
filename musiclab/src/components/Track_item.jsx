import "./Track_item.css"

const Track_item = ({artists, name, id, album, popularity, duration_ms, index}) => {
    function msToTime(duration) {
        var milliseconds = parseInt((duration%1000)/100)
            , seconds = parseInt((duration/1000)%60)
            , minutes = parseInt((duration/(1000*60))%60)
            , hours = parseInt((duration/(1000*60*60))%24);

        hours = (hours < 10) ? "0" + hours : hours;
        minutes = (minutes < 10) ? "0" + minutes : minutes;
        seconds = (seconds < 10) ? "0" + seconds : seconds;

        return minutes + ":" + seconds;
    }
    const track_time = msToTime(duration_ms)

    return (
        <li key={id} className="track-item">
            <div className="track-number">{index+1}</div>
            <div className="track-main">
                <img
                    src={album.images[2].url}
                    alt={album.name}
                    className="album-art"
                    loading="lazy"
                />
                <div className="track-info">
                    <div className="track-name">{name}</div>
                    <div className="track-artists">
                        {artists.map((art) => (
                            <span key={art.id}>{art.name}</span>
                        ))}
                    </div>
                    <div className="track-album">{album.name}</div>
                </div>
            </div>
            <div className="track-meta">
                <div className="duration">{track_time}</div>
                <div className="popularity">♪ {popularity}</div>
            </div>
        </li>
    )
}

export default Track_item