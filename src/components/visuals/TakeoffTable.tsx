import video from "@/assets/Take-off.mp4";

const TakeoffTable = ({ className = "" }: { className?: string }) => (
  <div className={`relative w-full h-full rounded-lg overflow-hidden ${className}`}>
    
    <video
      src={video}
      autoPlay
      loop
      muted
      playsInline
      className="w-full h-full object-cover"
    />

  </div>
);

export default TakeoffTable;