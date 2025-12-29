'use client';

import { Star } from 'lucide-react';

interface ReviewCardProps {
    customerName: string;
    rating: number;
    comment: string;
    location?: string;
    createdAt: string;
    isRTL: boolean;
}

export default function ReviewCard({ customerName, rating, comment, location, createdAt, isRTL }: ReviewCardProps) {
    return (
        <div className={`bg-white rounded-[20px] p-8 shadow-[0_2px_40px_rgba(0,0,0,0.04)] hover:shadow-[0_2px_40px_rgba(0,0,0,0.08)] transition-shadow duration-300 h-full flex flex-col justify-between border border-gray-50 ${isRTL ? 'text-right' : 'text-left'}`}>
            <div>
                {/* Stars */}
                <div className={`flex gap-1 mb-6 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
                    {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                            key={star}
                            className={`w-5 h-5 ${star <= rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'fill-gray-200 text-gray-200'
                                }`}
                        />
                    ))}
                </div>

                {/* Comment */}
                <p className="text-gray-600 leading-relaxed text-[15px] mb-8 line-clamp-4">
                    {comment}
                </p>
            </div>

            {/* User Profile */}
            <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
                {/* Avatar */}
                <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-yellow-600 font-bold text-lg">
                        {customerName.charAt(0).toUpperCase()}
                    </span>
                    {/* Note: In a real app, we would use <Image /> here if an avatar URL exists */}
                </div>

                {/* Info */}
                <div>
                    <h4 className="font-bold text-gray-900 text-base">
                        {customerName}
                    </h4>
                    {location && (
                        <p className="text-gray-400 text-sm mt-0.5">
                            {location}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}
