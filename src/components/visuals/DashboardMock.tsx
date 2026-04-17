import image from "@/assets/235.jpg.jpeg";

const DashboardMock = ({ className = "" }: { className?: string }) => (
  <div className={`relative w-full h-full rounded-lg overflow-hidden ${className}`}>
    <img
      src={image}
      alt="Drawing View"
      className="w-full h-full object-cover"
    />
  </div>
);

export default DashboardMock;