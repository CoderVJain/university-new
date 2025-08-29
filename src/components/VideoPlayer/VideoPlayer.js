import React, { useRef } from 'react'
import './VideoPlayer.css'
import collegeVideo from '../../images/college-video-6XtGR-D3.mp4'

const VideoPlayer = ({ playVideo, setPlayVideo }) => {

    const player = useRef(null);

    const closePlayer = (e) => {
        if (e.target === player.current) {
            setPlayVideo(false);
        }
    }
    return ( 
        <div className={`video-player ${playVideo ? '' : 'hide'}`} ref={player} onClick={closePlayer}>
            <video src={collegeVideo} autoPlay muted controls></video>
        </div>
    )
}

export default VideoPlayer
