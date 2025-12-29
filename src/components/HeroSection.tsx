'use client';

import Image from 'next/image';
import { Phone, Twitter, Instagram, Facebook, MessageCircle } from 'lucide-react';
import { Translations } from '@/lib/translations/ar';

interface HeroSectionProps {
    t: Translations;
    isRTL: boolean;
}

export default function HeroSection({ t, isRTL }: HeroSectionProps) {
    const whatsappNumber = "1234567890";
    const phoneNumber = "+966 50 123 4567";

    return (
        <section className="bg-brand-cream py-12 px-6">
            <div className="container mx-auto max-w-7xl">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <div className={`${isRTL ? 'lg:order-2 text-right' : 'lg:order-1 text-left'} space-y-8`}>
                        {/* Main Heading */}
                        <h1 className="text-5xl md:text-6xl lg:text-6xl font-black text-brand-secondary leading-tight">
                            {isRTL ? (
                                <>
                                    كل احتياجاتك<br />
                                    واصله <span className="text-brand-primary">لحدي بابك</span>
                                </>
                            ) : (
                                <>
                                    Enjoy Your<br />
                                    Delicious <span className="text-brand-primary">Food</span>
                                </>
                            )}
                        </h1>

                        {/* Subheading */}
                        <p className="text-lg md:text-xl text-gray-600 max-w-md">
                            {isRTL
                                ? 'نوصل ليك أي حاجة داخل المدينة بسرعة وأمان'
                                : 'We will fill your tummy with delicious food with fast delivery.'
                            }
                        </p>

                        {/* CTA Button */}
                        <button className="bg-brand-primary hover:bg-brand-primary-hover text-white px-10 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all">
                            {isRTL ? 'اطلب الآن' : 'Order now'}
                        </button>

                        {/* Social Media Icons */}
                        <div className="flex gap-3 pt-4">
                            {[
                                { icon: Twitter, bg: 'bg-brand-primary' },
                                { icon: Instagram, bg: 'bg-brand-secondary' },
                                { icon: Facebook, bg: 'bg-brand-blue' },
                                { icon: MessageCircle, bg: 'bg-brand-accent' },
                            ].map((social, index) => {
                                const Icon = social.icon;
                                return (
                                    <button
                                        key={index}
                                        className={`${social.bg} hover:opacity-80 w-11 h-11 rounded-lg flex items-center justify-center transition-opacity`}
                                    >
                                        <Icon className="w-5 h-5 text-white" />
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Image Section */}
                    <div className={`relative ${isRTL ? 'lg:order-1' : 'lg:order-2'}`}>
                        <div className="relative w-full h-[500px] md:h-[600px] flex items-center justify-center">
                            {/* Large Yellow Circle Background - Brand Primary */}
                            <div className="absolute inset-0 bg-brand-primary rounded-full transform scale-90"></div>

                            {/* Delivery Person Icon */}
                            <div className="relative z-10 w-full h-full flex items-center justify-center">
                                <Image
                                    src="/images/delivery_hero1.png"
                                    alt="خدمة التوصيل - على الباب"
                                    width={330}
                                    height={330}
                                    className="object-contain"
                                    priority
                                />
                            </div>

                            {/* Phone Number Badge */}
                            <div className="absolute top-16 left-0 bg-white rounded-2xl px-6 py-4 shadow-xl flex items-center gap-3 z-20">
                                <div className="w-12 h-12 bg-brand-primary rounded-full flex items-center justify-center">
                                    <Phone className="w-6 h-6 text-white" />
                                </div>
                                <div className="text-left">
                                    <p className="text-xs text-gray-500 font-medium">
                                        {isRTL ? 'رقم الهاتف:' : 'Phone number:'}
                                    </p>
                                    <p className="text-sm font-bold text-brand-secondary">{phoneNumber}</p>
                                </div>
                            </div>

                            {/* Testimonial Card */}
                            <div className="absolute bottom-8 right-0 bg-white rounded-2xl px-6 py-4 shadow-xl max-w-xs z-20">
                                <div className="flex items-start gap-3">
                                    <div className="text-3xl text-brand-primary">"</div>
                                    <div>
                                        <p className="text-sm text-gray-700 leading-relaxed">
                                            {isRTL
                                                ? 'توصيل سريع وطاقم ودود , وصل الطلب مكتمل'
                                                : 'Fast delivery and friendly staff. The food was hot and very tasty.'
                                            }
                                        </p>
                                    </div>
                                    <div className="text-3xl text-brand-primary">"</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
