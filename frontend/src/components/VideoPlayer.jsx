const VideoPlayer = ({ trailer }) => {
  return (
    <div className="video-wrapper">
      <iframe
        width="100%"
        height="480"
        src={trailer}
        title="Movie Trailer"
        frameBorder="0"
        allowFullScreen
      ></iframe>
    </div>
  );
};

export default VideoPlayer;
