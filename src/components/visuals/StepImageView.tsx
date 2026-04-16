import stepImage from "@/assets/How it Works_Step 1.png";

const StepImageView = ({ className = "" }: { className?: string }) => {
  return (
    <div
      className={`relative w-full h-full bg-background/40 rounded-lg overflow-hidden ${className}`}
    >
      {/* IMAGE */}
      <img
        src={stepImage}
        alt="How it works step"
        className="w-full h-full object-cover"
      />

      {/* OPTIONAL LABEL */}
      <div className="absolute bottom-3 right-3 px-2 py-1 rounded bg-background/70 border border-border/30 backdrop-blur-sm">
        <span className="text-[10px] text-muted-foreground font-mono">
          STEP 01
        </span>
      </div>
    </div>
  );
};

export default StepImageView;