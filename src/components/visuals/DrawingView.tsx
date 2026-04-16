import image from "@/assets/Visual Verification_See more before you price more.png";

const DrawingView = ({ className = "" }: { className?: string }) => (
  <div className={`relative w-full h-full rounded-lg overflow-hidden ${className}`}>
    <img
      src={image}
      alt="Drawing View"
      className="w-full h-full object-cover"
    />
  </div>
);

export default DrawingView;