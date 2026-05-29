import { Star, StarHalf } from 'lucide-react';

const StarRating = ({ rating, showNumber = false }) => {
  const fullStars = Math.floor(rating || 0);
  const hasHalfStar = (rating || 0) - fullStars >= 0.5;
  const emptyStars = Math.max(0, 5 - fullStars - (hasHalfStar ? 1 : 0));

  return (
    <div className="flex items-center">
      <div className="flex space-x-0.5">
        {[...Array(fullStars)].map((_, i) => (
          <Star key={`full-${i}`} size={16} className="fill-accent-500 text-accent-500" />
        ))}
        {hasHalfStar && <StarHalf size={16} className="fill-accent-500 text-accent-500" />}
        {[...Array(emptyStars)].map((_, i) => (
          <Star key={`empty-${i}`} size={16} className="text-gray-300" />
        ))}
      </div>
      {showNumber && <span className="ml-2 text-sm font-medium text-gray-700">{(rating || 0).toFixed(1)}</span>}
    </div>
  );
};

export default StarRating;
