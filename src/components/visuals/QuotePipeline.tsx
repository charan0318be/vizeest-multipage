import video from "@/assets/Quote Readiness.mp4";

const QuotePipline = ({ className = "" }: { className?: string }) => (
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

export default QuotePipline;