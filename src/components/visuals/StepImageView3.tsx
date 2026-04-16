import stepImage3 from "@/assets/How it Works_Step 2.2.png";

const StepImageView3 = ({ className = "" }: { className?: string }) => {
  return (
    <div
      className={`relative w-full h-full bg-background/40 rounded-lg overflow-hidden ${className}`}
    >
      {/* IMAGE */}
      <img
        src={stepImage3}
        alt="How it works step 3"
        className="w-full h-full object-cover"
      />

      {/* OPTIONAL LABEL */}
      <div className="absolute bottom-3 right-3 px-2 py-1 rounded bg-background/70 border border-border/30 backdrop-blur-sm">
        <span className="text-[10px] text-muted-foreground font-mono">
          STEP 03
        </span>
      </div>
    </div>
  );
};

export default StepImageView3;