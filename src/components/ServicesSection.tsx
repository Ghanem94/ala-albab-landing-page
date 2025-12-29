'use client';

import { ShoppingCart, UtensilsCrossed, Pill, ShoppingBasket, Package } from 'lucide-react';
import { Translations } from '@/lib/translations/ar';

interface ServicesSectionProps {
    t: Translations;
    isRTL: boolean;
}

export default function ServicesSection({ t, isRTL }: ServicesSectionProps) {
    const services = isRTL ? [
        {
            title: 'توصيل الطلبات',
            description: 'خدمة توصيل سريعة وموثوقة لجميع طلباتك اليومية مع تتبع مباشر للطلب',
            icon: ShoppingCart,
            gradient: 'from-yellow-400 to-orange-500',
        },
        {
            title: 'توصيل المطاعم',
            description: 'احصل على وجباتك المفضلة من أفضل المطاعم ساخنة وطازجة حتى باب منزلك',
            icon: UtensilsCrossed,
            gradient: 'from-red-400 to-pink-500',
        },
        {
            title: 'توصيل الصيدليات',
            description: 'توصيل آمن وسريع للأدوية والمستلزمات الطبية من الصيدليات المعتمدة',
            icon: Pill,
            gradient: 'from-green-400 to-emerald-500',
        },
        {
            title: 'توصيل السوبرماركت',
            description: 'تسوق احتياجاتك من البقالة والمنتجات اليومية مع توصيل سريع في نفس اليوم',
            icon: ShoppingBasket,
            gradient: 'from-blue-400 to-cyan-500',
        },
        {
            title: 'توصيل الأغراض الشخصية',
            description: 'خدمة توصيل مخصصة لأغراضك الشخصية والهدايا بعناية فائقة واحترافية',
            icon: Package,
            gradient: 'from-purple-400 to-indigo-500',
        },
    ] : [
        {
            title: 'Order Delivery',
            description: 'Fast and reliable delivery service for all your daily orders with real-time tracking',
            icon: ShoppingCart,
            gradient: 'from-yellow-400 to-orange-500',
        },
        {
            title: 'Restaurant Delivery',
            description: 'Get your favorite meals from top restaurants delivered hot and fresh to your doorstep',
            icon: UtensilsCrossed,
            gradient: 'from-red-400 to-pink-500',
        },
        {
            title: 'Pharmacy Delivery',
            description: 'Safe and quick delivery of medicines and medical supplies from certified pharmacies',
            icon: Pill,
            gradient: 'from-green-400 to-emerald-500',
        },
        {
            title: 'Supermarket Delivery',
            description: 'Shop for groceries and daily essentials with same-day delivery to your home',
            icon: ShoppingBasket,
            gradient: 'from-blue-400 to-cyan-500',
        },
        {
            title: 'Personal Item Delivery',
            description: 'Dedicated delivery service for your personal items and gifts with utmost care',
            icon: Package,
            gradient: 'from-purple-400 to-indigo-500',
        },
    ];

    return (
        <section className="bg-gradient-to-b from-white to-brand-light-yellow py-20 px-6">
            <div className="container mx-auto max-w-7xl">
                {/* Section Header */}
                <div className={`text-center mb-16 ${isRTL ? 'text-right md:text-center' : 'text-left md:text-center'}`}>
                    <p className="text-brand-primary font-bold text-sm uppercase tracking-wider mb-3 animate-fade-in">
                        {isRTL ? 'خدماتنا' : 'OUR SERVICES'}
                    </p>
                    <h2 className="text-4xl md:text-5xl font-black text-brand-secondary mb-4 animate-slide-up">
                        {isRTL ? 'خدمات التوصيل المتكاملة' : 'Complete Delivery Services'}
                    </h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        {isRTL
                            ? 'نوفر لك مجموعة شاملة من خدمات التوصيل السريع والموثوق لتلبية جميع احتياجاتك اليومية'
                            : 'We provide you with a comprehensive range of fast and reliable delivery services to meet all your daily needs'
                        }
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <div
                                key={index}
                                className={`group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 ${isRTL ? 'text-right' : 'text-left'}`}
                            >
                                {/* Decorative gradient border on hover */}
                                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>

                                {/* Icon with gradient background */}
                                <div className={`mb-6 ${isRTL ? 'flex justify-end' : 'flex justify-start'}`}>
                                    <div className={`relative w-20 h-20 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300`}>
                                        <Icon className="w-10 h-10 text-white stroke-[2.5]" />
                                        {/* Glow effect */}
                                        <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.gradient} blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300`}></div>
                                    </div>
                                </div>

                                {/* Title */}
                                <h3 className="text-2xl font-bold text-brand-secondary mb-3 group-hover:text-brand-primary transition-colors duration-300">
                                    {service.title}
                                </h3>

                                {/* Description */}
                                <p className="text-gray-600 leading-relaxed">
                                    {service.description}
                                </p>

                                {/* Bottom accent line */}
                                <div className={`mt-6 h-1 w-0 group-hover:w-full bg-gradient-to-r ${service.gradient} transition-all duration-500 rounded-full`}></div>
                            </div>
                        );
                    })}
                </div>

                {/* Call to Action */}
                <div className="text-center mt-16">
                    <button className="bg-gradient-to-r from-brand-primary to-yellow-500 hover:from-brand-primary-hover hover:to-yellow-600 text-white font-bold py-4 px-10 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                        {isRTL ? 'اطلب الآن' : 'Order Now'}
                    </button>
                </div>
            </div>
        </section>
    );
}
