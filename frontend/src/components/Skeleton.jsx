const Skeleton = ({ className = '' }) => {
  return (
    <div className={`animate-pulse bg-gray-200 rounded-2xl ${className}`}>
      <div className="w-full h-full min-h-[20px]"></div>
    </div>
  );
};

export const ProductSkeleton = () => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col h-full">
      <Skeleton className="aspect-square rounded-none" />
      <div className="p-5 flex flex-col flex-grow">
        <Skeleton className="h-6 w-3/4 mb-2" />
        <Skeleton className="h-6 w-1/2 mb-4" />
        <Skeleton className="h-4 w-1/3 mb-4 mt-auto" />
        <div className="flex justify-between items-end mb-4">
          <Skeleton className="h-6 w-1/3" />
        </div>
        <Skeleton className="h-10 w-full rounded-xl" />
      </div>
    </div>
  );
};

export default Skeleton;
