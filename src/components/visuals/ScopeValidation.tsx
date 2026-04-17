import scopeVideo from "@/assets/Scope Confidence.mp4"; // 👈 your video file

const ScopeValidation = ({ className = "" }: { className?: string }) => (
  <div className={`relative w-full h-full rounded-lg overflow-hidden ${className}`}>
    
    {/* VIDEO */}
    <video
      src={scopeVideo}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      className="w-full h-full object-cover"
    />

    {/* OPTIONAL LABEL */}
    {/* <div className="absolute top-2 left-2 px-2 py-1 rounded bg-primary/10 border border-primary/20 backdrop-blur-sm">
      <span className="text-[10px] font-mono text-primary">
        SCOPE CHECK
      </span>
    </div> */}

  </div>
);

export default ScopeValidation;