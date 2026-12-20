import { useEffect, useRef, useState } from "react";
import { highlightsSlides } from "../constants";
import gsap from "gsap";
import { pauseImg, playImg, replayImg } from "../utils";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import VideoSources from "./VideoSources";

function VideoCarousel() {
  const videoRef = useRef([]);
  const trackRef = useRef(null);
  const setVideoRefElements = (el) => {
    if (el && !videoRef.current.includes(el)) {
      videoRef.current.push(el);
    }
  };
  const [video, setVideo] = useState({
    isEnd: false,
    startPlay: false,
    videoId: 0,
    isLastVideo: false,
    isPlaying: false,
  });
  const [loadedData, setLoadedData] = useState([]);
  const { isEnd, isLastVideo, startPlay, videoId, isPlaying } = video;
  gsap.registerPlugin(ScrollTrigger);
  useGSAP(() => {
    gsap.to(".slide", {
      transform: `translateX(${-100 * videoId}%)`,
      duration: 2,
      ease: "power2.inOut",
    });
  }, [isEnd, videoId]);
  useGSAP(() => {
    ScrollTrigger.create({
      trigger: trackRef.current,
      start: "top 70%",
      once: true,
      onEnter: () => {
        if (videoRef.current[0]) videoRef.current[0].preload = "auto";
        setVideo((prev) => ({ ...prev, startPlay: true, isPlaying: true }));
      },
    });
  }, []);
  useEffect(() => {
    const next = videoRef.current[videoId + 1];
    if (next) next.preload = "auto";
  }, [videoId]);
  useEffect(() => {
    if (loadedData.length >= highlightsSlides.length) {
      if (!isPlaying) {
        videoRef.current[videoId].pause();
      } else if (startPlay) {
        videoRef.current[videoId].play();
      }
    }
  }, [startPlay, videoId, isPlaying, loadedData]);
  const handleLoadedMetaData = (i, e) =>
    setLoadedData((prevVideo) => [...prevVideo, e]);
  const videoSpanRef = useRef([]);
  const videoDivRef = useRef([]);
  const setVideoDivRefElements = (el) => {
    if (el && !videoDivRef.current.includes(el)) {
      videoDivRef.current.push(el);
    }
  };
  const setVideoSpanRefElements = (el) => {
    if (el && !videoSpanRef.current.includes(el)) {
      videoSpanRef.current.push(el);
    }
  };
  useEffect(() => {
    let currentProgress = 0;
    let span = videoSpanRef.current;
    if (span[videoId]) {
      let anim = gsap.to(span[videoId], {
        onUpdate: () => {
          const progress = Math.ceil(anim.progress() * 100);
          if (progress !== currentProgress) {
            currentProgress = progress;
            gsap.to(videoDivRef.current[videoId], {
              width:
                window.innerWidth < 760
                  ? "10vw"
                  : window.innerWidth < 1200
                    ? "10vw"
                    : "4vw",
            });
            gsap.to(span[videoId], {
              width: `${currentProgress}%`,
              backgroundColor: "white",
            });
          }
        },
        onComplete: () => {
          if (isPlaying) {
            gsap.to(videoDivRef.current[videoId], {
              width: "12px",
            });
            gsap.to(span[videoId], {
              backgroundColor: "#afafaf",
            });
          }
        },
      });
      if (videoId === 0) {
        anim.restart();
      }
      const animUpdate = () => {
        anim.progress(
          videoRef.current[videoId].currentTime /
            highlightsSlides[videoId].videoDuration,
        );
      };
      if (isPlaying) {
        gsap.ticker.add(animUpdate);
      } else {
        gsap.ticker.remove(animUpdate);
      }
    }
  }, [videoId, startPlay]);

  function handleProcess(type, i) {
    switch (type) {
      case "video-end":
        setVideo((prevVideo) => ({
          ...prevVideo,
          isEnd: true,
          videoId: i + 1,
        }));
        break;
      case "video-last":
        setVideo((prevVideo) => ({ ...prevVideo, isLastVideo: true }));
        break;
      case "video-reset":
        setVideo((prevVideo) => ({
          ...prevVideo,
          isLastVideo: false,
          videoId: 0,
        }));
        break;
      case "toggle":
        setVideo((prevVideo) => ({
          ...prevVideo,
          isPlaying: !prevVideo.isPlaying,
        }));
        break;
      default:
        return video;
    }
  }
  return (
    <>
      <div className="flex items-center">
        {highlightsSlides.map((list, i) => (
          <div key={list.id} className="slide pr-10 sm:pr-20">
            <div className="video-carousel_container">
              <div className="flex-center h-full w-full overflow-hidden rounded-3xl bg-black">
                <video
                  playsInline={true}
                  preload="metadata"
                  muted
                  poster={list.video.poster}
                  ref={setVideoRefElements}
                  className={`${list.id === 2 ? "translate-x-44" : ""} carousel-video pointer-events-none`}
                  onEnded={() =>
                    i !== highlightsSlides.length - 1
                      ? handleProcess("video-end", i)
                      : handleProcess("video-last")
                  }
                  onPlay={() =>
                    setVideo((prevVideo) => ({
                      ...prevVideo,
                      isPlaying: true,
                    }))
                  }
                  onLoadedMetadata={(e) => handleLoadedMetaData(i, e)}
                >
                  <VideoSources video={list.video} />
                </video>
              </div>
              <div className="absolute top-12 left-[5%] z-10">
                {list.textLists.map((text) => (
                  <p key={text} className="font-medium md:text-2xl">
                    {text}
                  </p>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex-center relative mt-10">
        <div className="flex-center rounded-full bg-gray-300 px-7 py-5 backdrop-blur">
          {videoRef.current.map((_, i) => {
            return (
              <span
                key={i}
                ref={setVideoDivRefElements}
                className="relative mx-2 h-3 w-3 cursor-pointer rounded-full bg-gray-200"
              >
                <span
                  className="absolute h-full w-full rounded-full"
                  ref={setVideoSpanRefElements}
                />
              </span>
            );
          })}
        </div>
        <button className="control-btn">
          <img
            src={isLastVideo ? replayImg : !isPlaying ? playImg : pauseImg}
            alt={isLastVideo ? "play" : "pause"}
            onClick={
              isLastVideo
                ? () => handleProcess("video-reset")
                : () => handleProcess("toggle")
            }
          />
        </button>
      </div>
    </>
  );
}

export default VideoCarousel;
