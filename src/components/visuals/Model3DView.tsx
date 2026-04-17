import modelImage from "@/assets/Visual Verification_Technical Advantage.png"; // 👈 put your image in assets

const Model3DView = ({
  className = "",
}: {
  className?: string;
}) => {
  return (
    <div
      className={`relative w-full h-full rounded-lg overflow-hidden ${className}`}
    >
      {/* IMAGE */}
      <img
        src={modelImage}
        alt="3D Model View"
        className="w-full h-full object-cover"
      />

      {/* OPTIONAL LABEL */}
      {/* <div className="absolute top-2 right-2 px-2 py-1 rounded bg-secondary/10 border border-secondary/20 backdrop-blur-sm">
        <span className="text-[10px] font-mono text-secondary">
          3D MODEL
        </span>
      </div> */}
    </div>
  );
};

export default Model3DView;