import extraVideo from "@/assets/Take-off_From drawing sheet to organized BOM in minutes.mp4"; // 👈 your video file

const ExtraVideo = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`relative w-full h-full rounded-lg overflow-hidden ${className}`}>
      
      <video
        src={extraVideo}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="w-full h-full object-cover"
      />

    </div>
  );
};

export default ExtraVideo;