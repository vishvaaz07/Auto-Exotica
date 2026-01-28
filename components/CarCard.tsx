import React from 'react';
import { Car } from '../types';
import { ArrowRight } from 'lucide-react';

interface CarCardProps {
  car: Car;
}

export const CarCard: React.FC<CarCardProps> = ({ car }) => {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-slate-900 border border-slate-800 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-500/10 hover:border-indigo-500/30">
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <div className="absolute inset-0 bg-slate-800 animate-pulse" /> {/* Loading skeleton placeholder underneath */}
        <img
          src={car.imageUrl}
          alt={car.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
        <div className="absolute top-4 right-4">
          <span className="px-3 py-1 text-xs font-semibold tracking-wider text-white uppercase bg-indigo-600/90 backdrop-blur-md rounded-full shadow-lg">
            {car.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 relative z-10">
        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
          {car.name}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3">
          {car.description}
        </p>
        
        <button className="flex items-center text-sm font-semibold text-indigo-400 group-hover:text-indigo-300 transition-colors">
          View Details
          <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
};