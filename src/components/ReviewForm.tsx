'use client';

import { useState } from 'react';
import { Star, Send, Sparkles, User, MapPin, MessageSquare } from 'lucide-react';

interface ReviewFormProps {
    isRTL: boolean;
    onReviewSubmitted: () => void;
}

export default function ReviewForm({ isRTL, onReviewSubmitted }: ReviewFormProps) {
    const [formData, setFormData] = useState({
        customerName: '',
        rating: 0,
        comment: '',
        location: '',
    });
    const [hoveredRating, setHoveredRating] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setMessage(null);

        try {
            const response = await fetch('/api/reviews', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setMessage({
                    type: 'success',
                    text: isRTL ? '🎉 شكراً لك! تم إرسال تقييمك بنجاح' : '🎉 Thank you! Your review has been submitted successfully'
                });
                setFormData({ customerName: '', rating: 0, comment: '', location: '' });
                onReviewSubmitted();
            } else {
                const error = await response.json();
                setMessage({
                    type: 'error',
                    text: error.error || (isRTL ? 'حدث خطأ أثناء إرسال التقييم' : 'An error occurred while submitting your review')
                });
            }
        } catch (error) {
            setMessage({
                type: 'error',
                text: isRTL ? 'حدث خطأ أثناء إرسال التقييم' : 'An error occurred while submitting your review'
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="relative bg-white rounded-[2.5rem] p-8 shadow-2xl border border-white/50 backdrop-blur-xl overflow-hidden">
            {/* Decorative background gradients */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-secondary/5 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

            <div className="relative z-10">
                <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-brand-primary/10 flex items-center justify-center">
                        <Sparkles className="w-5 h-5 text-brand-primary" />
                    </div>
                    <h3 className={`text-2xl font-black text-brand-secondary ${isRTL ? 'text-right' : 'text-left'}`}>
                        {isRTL ? 'شارك تجربتك' : 'Share Experience'}
                    </h3>
                </div>

                <p className={`text-gray-500 mb-8 text-sm font-medium leading-relaxed ${isRTL ? 'text-right' : 'text-left'}`}>
                    {isRTL ? 'رأيك يهمنا ويساعدنا على تقديم خدمة أفضل لك وللآخرين' : 'Your opinion matters and helps us provide better service for you and others'}
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name Input */}
                    <div className="group">
                        <label className={`block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                            {isRTL ? 'الاسم' : 'Name'} <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <input
                                type="text"
                                required
                                value={formData.customerName}
                                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                                className={`w-full bg-gray-50 px-5 py-4 rounded-2xl border-2 border-transparent focus:border-brand-primary/20 focus:bg-white focus:ring-4 focus:ring-brand-primary/10 focus:outline-none transition-all font-medium text-gray-700 placeholder-gray-400 ${isRTL ? 'text-right pr-12' : 'text-left pl-12'}`}
                                placeholder={isRTL ? 'أدخل اسمك' : 'Enter your name'}
                            />
                            <User className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-brand-primary transition-colors ${isRTL ? 'right-4' : 'left-4'}`} />
                        </div>
                    </div>

                    {/* Location Input */}
                    <div className="group">
                        <label className={`block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                            {isRTL ? 'الموقع' : 'Location'}
                        </label>
                        <div className="relative">
                            <input
                                type="text"
                                value={formData.location}
                                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                className={`w-full bg-gray-50 px-5 py-4 rounded-2xl border-2 border-transparent focus:border-brand-primary/20 focus:bg-white focus:ring-4 focus:ring-brand-primary/10 focus:outline-none transition-all font-medium text-gray-700 placeholder-gray-400 ${isRTL ? 'text-right pr-12' : 'text-left pl-12'}`}
                                placeholder={isRTL ? 'مدينتك' : 'Your city'}
                            />
                            <MapPin className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-brand-primary transition-colors ${isRTL ? 'right-4' : 'left-4'}`} />
                        </div>
                    </div>

                    {/* Rating */}
                    <div>
                        <label className={`block text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 ${isRTL ? 'text-right' : 'text-left'}`}>
                            {isRTL ? 'التقييم' : 'Rating'} <span className="text-red-500">*</span>
                        </label>
                        <div className="flex flex-col items-center bg-gray-50 rounded-2xl p-4 border-2 border-transparent hover:border-brand-primary/10 transition-colors">
                            <div className="flex gap-2 mb-2">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                        key={star}
                                        type="button"
                                        onClick={() => setFormData({ ...formData, rating: star })}
                                        onMouseEnter={() => setHoveredRating(star)}
                                        onMouseLeave={() => setHoveredRating(0)}
                                        className="p-1 transition-transform hover:scale-110 focus:outline-none"
                                    >
                                        <Star
                                            className={`w-8 h-8 transition-all duration-200 ${star <= (hoveredRating || formData.rating)
                                                ? 'fill-yellow-400 text-yellow-400 drop-shadow-sm'
                                                : 'fill-gray-200 text-gray-200'
                                                }`}
                                        />
                                    </button>
                                ))}
                            </div>
                            <span className={`text-sm font-bold transition-colors ${formData.rating > 0 ? 'text-brand-primary' : 'text-gray-400'}`}>
                                {formData.rating > 0
                                    ? (isRTL ? `${formData.rating} من 5 نجوم` : `${formData.rating} out of 5 stars`)
                                    : (isRTL ? 'اختر تقييمك' : 'Select your rating')
                                }
                            </span>
                        </div>
                    </div>

                    {/* Comment */}
                    <div className="group">
                        <label className={`block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                            {isRTL ? 'التعليق' : 'Comment'} <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <textarea
                                required
                                value={formData.comment}
                                onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                                rows={4}
                                className={`w-full bg-gray-50 px-5 py-4 rounded-2xl border-2 border-transparent focus:border-brand-primary/20 focus:bg-white focus:ring-4 focus:ring-brand-primary/10 focus:outline-none transition-all font-medium text-gray-700 placeholder-gray-400 resize-none ${isRTL ? 'text-right pr-12' : 'text-left pl-12'}`}
                                placeholder={isRTL ? 'اكتب تجربتك هنا...' : 'Write your experience here...'}
                            />
                            <MessageSquare className={`absolute top-5 w-5 h-5 text-gray-400 group-focus-within:text-brand-primary transition-colors ${isRTL ? 'right-4' : 'left-4'}`} />
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={isSubmitting || formData.rating === 0}
                        className={`w-full bg-brand-primary text-white font-bold py-4 px-8 rounded-2xl shadow-lg shadow-brand-primary/25 hover:shadow-xl hover:shadow-brand-primary/30 transform hover:-translate-y-1 active:translate-y-0 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-3 overflow-hidden relative group ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}
                    >
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                        {isSubmitting ? (
                            <>
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                <span className="relative">{isRTL ? 'جاري الإرسال...' : 'Submitting...'}</span>
                            </>
                        ) : (
                            <>
                                <span className="relative">{isRTL ? 'إرسال التقييم' : 'Submit Review'}</span>
                                <Send className={`w-5 h-5 relative transition-transform duration-300 ${isRTL ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
                            </>
                        )}
                    </button>

                    {/* Success/Error Message */}
                    {message && (
                        <div
                            className={`p-4 rounded-2xl animate-fade-in text-sm font-medium ${message.type === 'success'
                                ? 'bg-green-50 text-green-700 border border-green-100'
                                : 'bg-red-50 text-red-700 border border-red-100'
                                } ${isRTL ? 'text-right' : 'text-left'}`}
                        >
                            {message.text}
                        </div>
                    )}
                </form>
            </div>
        </div>
    );
}
