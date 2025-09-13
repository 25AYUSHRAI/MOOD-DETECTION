import React, { useRef, useState } from "react";
import "../components/Moodsongs.css";

const MoodSongs = ({ Songs }) => {
  const [currentSong, setCurrentSong] = useState(null);
  const audioRef = useRef(null);

  const handlePlay = (song) => {
    if (audioRef.current) {
      audioRef.current.src = song.audio;
      audioRef.current.play();
      setCurrentSong(song.title);
    }
  };

  const handlePause = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setCurrentSong(null);
    }
  };

  return (
    <div className="mood-songs">
      <h2>Recommended Songs</h2>
      <audio ref={audioRef} style={{ display: "none" }} /> {/* hidden audio */}
      {Songs.map((song, index) => (
        <div className="song" key={index}>
          <div>
            <h2>{song.title}</h2>
            <p>{song.artist}</p>
          </div>
          <div className="play-pause-button">
            {currentSong === song.title ? (
              <i
                className="ri-pause-line"
                onClick={handlePause}
                style={{ fontSize: "2rem", cursor: "pointer" }}
              ></i>
            ) : (
              <i
                className="ri-play-circle-fill"
                onClick={() => handlePlay(song)}
                style={{ fontSize: "2rem", cursor: "pointer" }}
              ></i>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MoodSongs;
