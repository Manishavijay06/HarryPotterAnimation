import bg from "../assets/hog.png";
import "../style/LandingPage.css";
// import oneDH from "../assets/onedh.png";
// import twoDH from "../assets/seconddh.png";
// import thirdDH from "../assets/thirddh.png";
import harry from "../assets/harry.png";
import gsap from "gsap";
import { useRef, useEffect, useState } from "react";
import { useGSAP } from "@gsap/react";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import bgMusic from "../assets/harry_potter_theme.mp3";
import play from "../assets/play_icon.svg";
import pause from "../assets/pause_icon.svg";
import newspaper from "../assets/newspaper.png";

gsap.registerPlugin(useGSAP);
gsap.registerPlugin(MotionPathPlugin);

export default function LandingPage(){
    const bgRef=useRef(null);
    const newsref=useRef(null);
    const harryFlying=useRef(null);
    const audioRef=useRef(null);
    const [audioUnlocked, setAudioUnlocked] = useState(false);
    const handleMainPage=()=>{
        console.log("clicked-move to next page");
        gsap.to(newsref.current, {
            y: "+=10", x:"+=5",repeat: 3, yoyo: true,duration:0.15,
            onComplete: () => {
                console.log("Next scene here");
                gsap.to(newsref.current,{
                    scale:0,
                    duration:2,
                    opacity:0,
                    rotation:"360",
                })
            }
        });
    };
    useGSAP(()=>{
        gsap.to(harryFlying.current,{
            duration:4,
            ease:"none",
            motionPath: {
                path: [
                    { x: -120, y: 0 },     
                    { x: -20,  y: 160 },   
                    { x: 120,  y: 240 },   
                    { x: 300,  y: 300 },   
                    { x: 520,  y: 360 },   
                    { x: 760,  y: 420 },   
                    { x: 980,  y: 480 },   
                    { x: 1700, y: 500}    
                ],
                autoRotate: true,
                curviness: 2,
            },
            scale:4
        })
        gsap.to(newsref.current, {
            opacity:1,
            duration: 5,
            ease: "power1.in",
            motionPath: {
                path: [
                    { x: 120, y: 0 },
                    { x: 440,  y: 300 },
                    { x: 650,  y: 380 },
                ],
                autoRotate: true,
                curviness: 3
            },
            delay: 3,
            scale:10,
        });
    })

    useEffect(() => {
        const audioElement = audioRef.current;
        if (!audioElement) return;

        const startAudio = () => {
            audioElement.volume = 0.6;
            audioElement.play().then(() => {
                setAudioUnlocked(true);
            }).catch(() => {
                // Ignore; user may cancel or platform may still block
            });
        };

        const onFirstGesture = () => {
            startAudio();
        };

        window.addEventListener("pointerdown", onFirstGesture, { once: true });
        window.addEventListener("keydown", onFirstGesture, { once: true });

        return () => {
            window.removeEventListener("pointerdown", onFirstGesture);
            window.removeEventListener("keydown", onFirstGesture);
        };
    }, []);
    return(
        <>
            <div className="Landing-Page-bg" ref={bgRef}>
                <img src={bg}></img>
                <audio ref={audioRef} src={bgMusic} loop preload="auto" />
                {!audioUnlocked && (
                    <div
                        onClick={() => {
                            if (!audioRef.current) return;
                            audioRef.current.volume = 1;
                            audioRef.current.play().then(() => setAudioUnlocked(true)).catch(() => {});
                        }}
                        style={{
                            position: "absolute",
                            right: 12,
                            top: 12,
                            zIndex: 2,
                            padding: "8px 12px",
                            borderRadius: 6,
                            cursor: "pointer"
                        }}
                    >
                        <img className="playpauseicons" src={play}></img>
                    </div>
                )}
                {audioUnlocked && (
                    <div
                        onClick={() => {
                            if (!audioRef.current) return;
                            audioRef.current.volume = 0;
                            audioRef.current.play().then(() => setAudioUnlocked(false)).catch(() => {});
                        }}
                        style={{
                            position: "absolute",
                            right: 12,
                            top: 12,
                            zIndex: 2,
                            padding: "8px 12px",
                            borderRadius: 6,
                            cursor: "pointer"
                        }}
                    >
                        <img className="playpauseicons" src={pause}></img>
                    </div>
                )}
                <div className="harry" ref={harryFlying}>
                    <img src={harry}></img>  
                </div>
                <div className="newsanimate" ref={newsref}>
                    <img src={newspaper} onClick={handleMainPage}></img>
                </div>
            </div>
        </>
    )
}