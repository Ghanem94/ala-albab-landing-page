'use client';

import { useState, useEffect } from 'react';
import ReviewCard from './ReviewCard';
import ReviewForm from './ReviewForm';
import { Translations } from '@/lib/translations/ar';
import { MessageCircle, Star, Quote, Sparkles } from 'lucide-react';

interface ReviewsSectionProps {
    t: Translations;
    isRTL: boolean;
}

interface Review {
    id: number;
    customerName: string;
    rating: number;
    comment: string;
    location?: string;
    createdAt: string;
}

export default function ReviewsSection({ t, isRTL }: ReviewsSectionProps) {
    const [reviews, setReviews] = useState<Review[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchReviews = async () => {
        try {
            setIsLoading(true);
            const response = await fetch('/api/reviews');
            if (response.ok) {
                const data = await response.json();
                setReviews(data);
                setError(null);
            } else {
                setError(isRTL ? 'فشل في تحميل التقييمات' : 'Failed to load reviews');
            }
        } catch (err) {
            setError(isRTL ? 'حدث خطأ أثناء تحميل التقييمات' : 'An error occurred while loading reviews');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchReviews();
    }, []);

    // Calculate average rating
    const averageRating = reviews.length > 0
        ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
        : '0.0';

    return (
        <section className="relative bg-gradient-to-b from-brand-cream/20 to-white py-24 px-6 overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-brand-primary/5 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-brand-secondary/5 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2"></div>
            <div className="absolute top-1/2 left-1/2 w-[900px] h-[900px] bg-white/60 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

            <div className="container mx-auto max-w-7xl relative z-10">
                {/* Section Header */}
                <div className="text-center mb-20">
                    <div className="inline-flex items-center justify-center gap-2 mb-6 bg-white shadow-sm border border-brand-primary/10 px-6 py-2 rounded-full transform hover:scale-105 transition-transform duration-300">
                        <Sparkles className="w-5 h-5 text-brand-primary animate-pulse" />
                        <span className="text-brand-primary font-bold text-sm uppercase tracking-wider">
                            {isRTL ? 'آراء العملاء' : 'CUSTOMER REVIEWS'}
                        </span>
                    </div>

                    <h2 className="text-4xl md:text-6xl font-black text-brand-secondary mb-8 leading-tight">
                        {isRTL ? 'ماذا يقول ' : 'What '}
                        <span className="relative inline-block mx-2">
                            {isRTL ? 'عملاؤنا' : 'Our Customers'}
                            <svg className="absolute w-full h-3 -bottom-1 left-0 text-yellow-400 opacity-50 z-0" viewBox="0 0 100 10" preserveAspectRatio="none">
                                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                            </svg>
                        </span>
                        {isRTL ? '؟' : ' Say?'}
                    </h2>

                    <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto mb-12 leading-relaxed font-medium">
                        {isRTL
                            ? 'نفخر بثقة عملائنا وسعادتهم بخدماتنا. اقرأ تجاربهم الحقيقية معنا وكيف ساعدناهم في تلبية احتياجاتهم.'
                            : 'We take pride in our customers\' trust and satisfaction. Read their real experiences with us and how we helped them meet their needs.'
                        }
                    </p>

                    {/* Stats */}
                    {reviews.length > 0 && (
                        <div className="inline-flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 bg-white/80 backdrop-blur-xl px-10 py-6 rounded-3xl shadow-lg border border-white/50 hover:shadow-xl transition-shadow duration-300">
                            <div className="flex items-center gap-4">
                                <div className="text-5xl font-black text-brand-secondary">{averageRating}</div>
                                <div className="flex flex-col items-start gap-1">
                                    <div className="flex gap-1">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <Star
                                                key={star}
                                                className={`w-5 h-5 ${star <= Math.round(parseFloat(averageRating))
                                                    ? 'fill-yellow-400 text-yellow-400'
                                                    : 'fill-gray-200 text-gray-200'
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                    <span className="text-sm text-gray-500 font-medium">
                                        {isRTL ? 'متوسط التقييم' : 'Average Rating'}
                                    </span>
                                </div>
                            </div>
                            <div className="hidden md:block w-px h-12 bg-gray-200"></div>
                            <div className="flex flex-col items-center md:items-start">
                                <span className="text-3xl font-black text-brand-primary">{reviews.length}+</span>
                                <span className="text-sm text-gray-500 font-medium">
                                    {isRTL ? 'عميل سعيد' : 'Happy Customers'}
                                </span>
                            </div>
                        </div>
                    )}
                </div>

                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    {/* Review Form - Takes 4 columns (1/3) */}
                    <div className={`lg:col-span-4 ${isRTL ? 'lg:order-1' : 'lg:order-2'}`}>
                        <div className="sticky top-24">
                            <ReviewForm isRTL={isRTL} onReviewSubmitted={fetchReviews} />
                        </div>
                    </div>

                    {/* Reviews Display - Takes 8 columns (2/3) */}
                    <div className={`lg:col-span-8 ${isRTL ? 'lg:order-2' : 'lg:order-1'}`}>
                        {isLoading ? (
                            <div className="grid md:grid-cols-2 gap-6">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="h-64 bg-white rounded-3xl animate-pulse shadow-sm border border-gray-100"></div>
                                ))}
                            </div>
                        ) : error ? (
                            <div className="flex items-center justify-center h-[400px] bg-red-50 rounded-3xl border border-red-100">
                                <div className="text-center p-8">
                                    <p className="text-red-600 font-medium text-lg mb-4">{error}</p>
                                    <button
                                        onClick={fetchReviews}
                                        className="px-6 py-2 bg-white text-red-600 rounded-full shadow-sm hover:shadow-md transition-all font-bold text-sm"
                                    >
                                        {isRTL ? 'حاول مرة أخرى' : 'Try again'}
                                    </button>
                                </div>
                            </div>
                        ) : reviews.length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-[400px] bg-white/60 rounded-3xl border border-white/50 backdrop-blur-sm text-center p-12 shadow-sm">
                                <div className="w-24 h-24 bg-brand-primary/5 rounded-full flex items-center justify-center mb-6 animate-bounce">
                                    <MessageCircle className="w-12 h-12 text-brand-primary" />
                                </div>
                                <h3 className="text-2xl font-bold text-brand-secondary mb-3">
                                    {isRTL ? 'لا توجد تقييمات بعد' : 'No reviews yet'}
                                </h3>
                                <p className="text-gray-600 text-lg max-w-md mx-auto">
                                    {isRTL ? 'كن أول من يشارك تجربته معنا! رأيك يهمنا ويساعد الآخرين.' : 'Be the first to share your experience with us! Your opinion matters and helps others.'}
                                </p>
                            </div>
                        ) : (
                            <div className="grid md:grid-cols-2 gap-6">
                                {reviews.map((review, index) => (
                                    <div
                                        key={review.id}
                                        className="animate-slide-up h-full"
                                        style={{ animationDelay: `${index * 100}ms` }}
                                    >
                                        <ReviewCard
                                            customerName={review.customerName}
                                            rating={review.rating}
                                            comment={review.comment}
                                            location={review.location}
                                            createdAt={review.createdAt}
                                            isRTL={isRTL}
                                        />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
