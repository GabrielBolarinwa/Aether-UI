function VideoSources({ video }) {
  return (
    <>
      <source src={video.webm} type='video/webm; codecs="vp9"' />
      <source src={video.mp4} type="video/mp4" />
    </>
  );
}
export default VideoSources;
