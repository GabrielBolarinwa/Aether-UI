import { useEffect, useRef } from "react";
import { pauseImg, playImg, replayImg } from "../utils";
import gsap from "gsap";

export default function VideoCarouselButtons({
  videoRef,
  isLastVideo,
  isPlaying,
  setVideo,
  video,
}) {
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
  const { videoId, startPlay } = video;
  useEffect(() => {
    const currentProgress = 0;
    let span = videoSpanRef.current;
    if (span[videoId]) {
      let anim = gsap.to(span[videoId], {
        onUpdate: () => {},
      });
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
      case "play":
        setVideo((prevVideo) => ({
          ...prevVideo,
          isPlaying: !prevVideo.isPlaying,
        }));
        break;
      default:
        break;
    }
  }
  useEffect(() => {
    console.log("Rendered");
  }, []);
  return (
    <>
      <div className="relative flex-center mt-10">
        <div className="flex-center py-5 px-7 bg-gray-300 backdrop-blur rounded-full">
          {videoRef.map((_, i) => (
            <span
              key={i}
              ref={setVideoDivRefElements}
              className="mx-2 w-3 h-3 bg-gray-200 rounded-full relative cursor-pointer"
            >
              <span
                className="absolute h-full w-full rounded-full"
                ref={setVideoSpanRefElements}
              />
            </span>
          ))}
        </div>
        <button className="control-btn">
          <img
            src={isLastVideo ? replayImg : !isPlaying ? playImg : pauseImg}
            alt={isLastVideo ? "play" : "pause"}
            onClick={
              isLastVideo
                ? () => handleProcess("video-reset")
                : !isPlaying
                  ? () => handleProcess("play")
                  : () => handleProcess("pause")
            }
          />
        </button>
      </div>
    </>
  );
}
