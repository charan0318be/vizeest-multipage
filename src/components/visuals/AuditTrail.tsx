import video from "@/assets/Review Confidence.mp4";

const AuditTrail = ({ className = "" }: { className?: string }) => (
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

export default AuditTrail;