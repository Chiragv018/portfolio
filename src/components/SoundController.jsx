import React, { useState, useRef, useEffect } from 'react';

const SoundController = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef(null);

    const toggleSound = () => {
        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play().catch(error => {
                console.log("Audio play failed:", error);
            });
        }
        setIsPlaying(!isPlaying);
    };

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = 0.2; // Set volume to 20%
        }
    }, []);

    return (
        <div className="sound-controller">
            <audio ref={audioRef} loop>
                {/* Nature sound: Forest Lullaby */}
                <source src="https://cdn.pixabay.com/download/audio/2021/08/09/audio_88447e769f.mp3?filename=forest-lullaby-110624.mp3" type="audio/mpeg" />
                Your browser does not support the audio element.
            </audio>
            <button onClick={toggleSound} className="sound-btn" aria-label="Toggle Background Sound">
                {isPlaying ? '🔊' : '🔇'}
            </button>
        </div>
    );
};

export default SoundController;
