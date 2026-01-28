import React, { useEffect, useState, useCallback } from 'react';
import { Car, LoadingState } from '../types';
import { CarCard } from './CarCard';
import { fetchCarsFromAI } from '../services/geminiService';
import { Sparkles, RefreshCw } from 'lucide-react';

const SHOWROOM_IMAGES = [
  'https://i.pinimg.com/1200x/cc/1a/96/cc1a961754086249217392064e768317.jpg',
  'https://i.pinimg.com/736x/04/62/bb/0462bb5e5980a0b3d25d1b171d68beda.jpg',
  'https://i.pinimg.com/1200x/e0/02/43/e00243e227aecf3c70559f5e9e0ce4e6.jpg',
  'https://i.pinimg.com/736x/03/1e/0f/031e0f2776092fd7f62c794eebf20edc.jpg',
  '/images/benz.jpg',
  '/images/Toyota%20Velfire.jpg',
];

// Default static data for initial load/fallback
const DEFAULT_CARS: Car[] = [
  {
    id: '1',
    name: 'BMW M340i',
    description: 'The ultimate driving machine featuring a 382-hp M TwinPower Turbo inline-6 engine.',
    imageUrl: SHOWROOM_IMAGES[0],
    category: 'Sport Sedan'
  },
  {
    id: '2',
    name: 'DEFENDER 110',
    description: 'The ultimate off-road expedition vehicle built for extreme climates.',
    imageUrl: SHOWROOM_IMAGES[1],
    category: 'SUV'
  },
  {
    id: '3',
    name: 'Mahindra BE6 ',
    description: 'Autonomous luxury lounge on wheels for the modern executive.',
    imageUrl: SHOWROOM_IMAGES[2],
    category: 'Electric'
  },
  {
    id: '4',
    name: 'Rolls Royce Cullinan',
    description: 'Where performance meets elegance.',
    imageUrl: SHOWROOM_IMAGES[3],
    category: 'Luxury'
  },
  {
    id: '5',
    name: 'BENZ A45 AMG',
    description: 'Precision german engineering delivering unmatched drift capabilities.',
    imageUrl: SHOWROOM_IMAGES[4],
    category: 'Luxury Hatchback'
  },
  {
    id: '6',
    name: 'Toyota Velfire',
    description: 'Travel in elegance, arrive in comfort.',
    imageUrl: SHOWROOM_IMAGES[5],
    category: 'Luxury MPV'
  },
];

export const CarGrid: React.FC = () => {
  const [cars, setCars] = useState<Car[]>(DEFAULT_CARS);
  const [status, setStatus] = useState<LoadingState>(LoadingState.IDLE);

  const handleGenerateCars = useCallback(async () => {
    setStatus(LoadingState.LOADING);
    try {
      const newCars = await fetchCarsFromAI();
      setCars(newCars);
      setStatus(LoadingState.SUCCESS);
    } catch (error) {
      console.error("Failed to fetch cars:", error);
      setStatus(LoadingState.ERROR);
      // Revert to default if error occurs, or keep current
    }
  }, []);

  return (
    <section id="explore" className="py-20 px-4 md:px-8 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
              Explore Our Fleet
            </h2>
            <p className="text-slate-400 max-w-xl text-lg">
              Discover a curated selection of the world's most extraordinary automobiles.
            </p>
          </div>
          
          <button
            onClick={handleGenerateCars}
            disabled={status === LoadingState.LOADING}
            className={`
              flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white transition-all
              ${status === LoadingState.LOADING 
                ? 'bg-slate-800 cursor-not-allowed' 
                : 'bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/40'}
            `}
          >
            {status === LoadingState.LOADING ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                Curating...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Refresh with AI
              </>
            )}
          </button>
        </div>

        {status === LoadingState.ERROR && (
           <div className="mb-8 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-center">
             Unable to connect to AI services. Showing default collection.
           </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </div>
    </section>
  );
};