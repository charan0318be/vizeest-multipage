import video from "@/assets/Visual-Verification.mp4";

const SyncedViews = ({ className = "" }: { className?: string }) => {
  return (
    <div
      className={`relative w-full h-full bg-background/40 rounded-lg overflow-hidden ${className}`}
    >
      {/* FULL VIDEO */}
      <video
        src={video}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="w-full h-full object-cover"
      />

      {/* OPTIONAL LABEL */}
      {/* <div className="absolute bottom-3 right-3 px-2 py-1 rounded bg-background/70 border border-border/30 backdrop-blur-sm">
        <span className="text-[10px] text-muted-foreground font-mono">
          VISUAL VERIFICATION
        </span>
      </div> */}
    </div>
  );
};

export default SyncedViews;