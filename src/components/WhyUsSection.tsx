'use client';

import { Clock, Shield, Smile, TrendingUp } from 'lucide-react';
import { Translations } from '@/lib/translations/ar';

interface WhyUsSectionProps {
    t: Translations;
    isRTL: boolean;
}

export default function WhyUsSection({ t, isRTL }: WhyUsSectionProps) {
    const features = [
        {
            icon: Clock,
            titleAr: 'توصيل سريع',
            titleEn: 'Fast Delivery',
            descAr: 'نضمن وصول طلبك في أسرع وقت ممكن',
            descEn: 'We guarantee your order arrives as fast as possible',
        },
        {
            icon: Shield,
            titleAr: 'آمن وموثوق',
            titleEn: 'Safe & Reliable',
            descAr: 'خدمة آمنة ومضمونة مع كل طلب',
            descEn: 'Safe and guaranteed service with every order',
        },
        {
            icon: Smile,
            titleAr: 'رضا العملاء',
            titleEn: 'Customer Satisfaction',
            descAr: 'سعادتك هي أولويتنا الأولى',
            descEn: 'Your happiness is our top priority',
        },
        {
            icon: TrendingUp,
            titleAr: 'أسعار تنافسية',
            titleEn: 'Competitive Prices',
            descAr: 'أفضل الأسعار في السوق',
            descEn: 'Best prices in the market',
        },
    ];

    return (
        <section className="bg-gradient-to-b from-white to-brand-cream py-20 px-6">
            <div className="container mx-auto max-w-7xl">
                {/* Section Header */}
                <div className={`text-center mb-16 ${isRTL ? 'text-right md:text-center' : 'text-left md:text-center'}`}>
                    <p className="text-brand-primary font-bold text-sm uppercase tracking-wider mb-3 animate-fade-in">
                        {isRTL ? 'لماذا نحن' : 'WHY CHOOSE US'}
                    </p>
                    <h2 className="text-4xl md:text-5xl font-black text-brand-secondary mb-4 animate-slide-up">
                        {isRTL ? 'لماذا تختار على الباب؟' : 'Why Choose Ala Al-Bab?'}
                    </h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        {isRTL
                            ? 'نقدم أفضل خدمة توصيل مع ضمان الجودة والسرعة'
                            : 'We provide the best delivery service with quality and speed guarantee'
                        }
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <div
                                key={index}
                                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                            >
                                {/* Icon */}
                                <div className="w-16 h-16 bg-gradient-to-br from-brand-primary to-yellow-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                    <Icon className="w-8 h-8 text-white" />
                                </div>

                                {/* Title */}
                                <h3 className={`text-xl font-bold text-brand-secondary mb-3 ${isRTL ? 'text-right' : 'text-left'}`}>
                                    {isRTL ? feature.titleAr : feature.titleEn}
                                </h3>

                                {/* Description */}
                                <p className={`text-gray-600 leading-relaxed ${isRTL ? 'text-right' : 'text-left'}`}>
                                    {isRTL ? feature.descAr : feature.descEn}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
