export const WeatherSkeleton = () => {
  return (
    <div className="w-full max-w-md mx-auto mt-8 p-6 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 animate-pulse">
      <div className="h-8 bg-white/20 rounded-full w-1/2 mb-4 mx-auto"></div>
      <div className="h-20 bg-white/20 rounded-2xl w-full mb-6"></div>
      <div className="flex justify-between">
        <div className="h-10 bg-white/20 rounded-xl w-1/3"></div>
        <div className="h-10 bg-white/20 rounded-xl w-1/3"></div>
      </div>
    </div>
  );
};