import { Star, MapPin } from 'lucide-react';

interface CollegeCardProps {
  name: string;
  location: string;
  rating: number;
  fees: string;
  placement: string;
  image: string;
}

export function CollegeCard({ name, location, rating, fees, placement, image }: CollegeCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
      <div className="h-48 overflow-hidden">
        <img src={image} alt={name} className="w-full h-full object-cover" />
      </div>
      <div className="p-6">
        <h3 className="font-semibold mb-2">{name}</h3>
        <div className="flex items-center gap-1 text-gray-600 mb-3">
          <MapPin className="w-4 h-4" />
          <span className="text-sm">{location}</span>
        </div>
        <div className="flex items-center gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
            />
          ))}
          <span className="text-sm text-gray-600 ml-1">({rating}.0)</span>
        </div>
        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Fees:</span>
            <span className="font-medium">{fees}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Placement:</span>
            <span className="font-medium text-green-600">{placement}</span>
          </div>
        </div>
        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
          View Details
        </button>
      </div>
    </div>
  );
}
