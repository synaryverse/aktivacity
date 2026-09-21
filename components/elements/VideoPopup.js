'use client'
import { useState, useEffect } from 'react'

export default function VideoPopup({ style, videoUrl }) {
    const [isOpen, setOpen] = useState(false)
    
    // Apni local video ka path ya dynamic path
    const localVideoPath = videoUrl || "/A2.mp4"

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'auto'
        }
        return () => {
            document.body.style.overflow = 'auto'
        }
    }, [isOpen])

    return (
        <>
            {style === 1 &&
                <a onClick={() => setOpen(true)} className="video-popup">
                    <img src="/assets/img/element/download.png" alt="img" className="hero-circle" />
                </a>
            }
            {style === 2 &&
                <a onClick={() => setOpen(true)} className="video-popup step-textcircle">
                    <span className="icon d-center radius100">
                        <i className="fas fa-play" />
                    </span>
                    <img src="/assets/img/element/step-textcircle.png" alt="img" className="step-circle" />
                </a>
            }
            {style === 3 &&
                <a onClick={() => setOpen(true)} className="video-popup position-relative">
                    <span className="icons themebg radius100 d-center">
                        <i className="fas fa-play" />
                    </span>
                </a>
            }

            {/* Custom Video Modal */}
            {isOpen && (
                <div className="modal-overlay" onClick={() => setOpen(false)} style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    zIndex: 9999,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center'
                }}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{
                        position: 'relative',
                        width: '80%',
                        maxWidth: '800px'
                    }}>
                        <button 
                            onClick={() => setOpen(false)}
                            style={{
                                position: 'absolute',
                                top: '-40px',
                                right: '0',
                                background: 'none',
                                border: 'none',
                                color: 'white',
                                fontSize: '24px',
                                cursor: 'pointer',
                                zIndex: 10000
                            }}
                        >
                            ✕
                        </button>
                        <iframe 
                            width="100%" 
                            height="500" 
                            src="https://www.youtube.com/embed/_2hPrctfFms?autoplay=1" 
                            title="YouTube video player" 
                            frameBorder="0" 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                            allowFullScreen
                            style={{ borderRadius: '8px', maxWidth: '100%', height: '70vh' }}
                        ></iframe>
                    </div>
                </div>
            )}
        </>
    )
}