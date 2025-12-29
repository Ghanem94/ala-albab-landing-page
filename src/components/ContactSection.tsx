'use client';

import { Translations } from '@/lib/translations/ar';
import { Mail, MapPin, ArrowLeft } from 'lucide-react';

interface ContactSectionProps {
    t: Translations;
    isRTL: boolean;
}

export default function ContactSection({ t, isRTL }: ContactSectionProps) {
    return (
        <section className="relative py-24 px-6 overflow-hidden bg-white">
            <div className="container mx-auto max-w-7xl relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Text Content */}
                    <div className={`${isRTL ? 'text-right order-1' : 'text-left order-1'}`}>
                        <div className="inline-flex items-center gap-2 mb-4 bg-yellow-50 px-4 py-1.5 rounded-full border border-yellow-100">
                            <span className="w-1.5 h-1.5 rounded-full bg-yellow-500"></span>
                            <span className="text-yellow-600 font-bold text-xs uppercase tracking-wider">
                                {isRTL ? 'تواصل معنا' : 'CONTACT US'}
                            </span>
                        </div>

                        <h2 className="text-4xl md:text-5xl font-black text-brand-secondary mb-6 leading-tight">
                            {isRTL ? 'نحن هنا ' : 'We are here '}
                            <span className="relative inline-block">
                                <span className="relative z-10">{isRTL ? 'لمساعدتك' : 'to help you'}</span>
                                <span className="absolute bottom-2 left-0 w-full h-3 bg-yellow-400/30 -z-0"></span>
                            </span>
                        </h2>

                        <p className="text-gray-500 text-base leading-relaxed mb-10 max-w-lg">
                            {isRTL
                                ? 'هل لديك استفسار أو تحتاج إلى مساعدة؟ فريقنا جاهز للرد على جميع تساؤلاتك وتقديم الدعم اللازم لك في أي وقت.'
                                : 'Have a question or need assistance? Our team is ready to answer all your inquiries and provide the necessary support at any time.'}
                        </p>

                        <div className="flex flex-col gap-5">
                            {/* Email Card */}
                            <div className="group flex items-center gap-5 p-5 rounded-[20px] bg-white border border-gray-100 shadow-[0_2px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_2px_20px_rgba(0,0,0,0.06)] transition-all duration-300">
                                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                                    <Mail className="w-6 h-6 text-blue-600" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-gray-400 text-xs font-bold mb-1">
                                        {isRTL ? 'البريد الإلكتروني' : 'Email Address'}
                                    </p>
                                    <a href="mailto:support@ala-albab.com" className="text-base font-bold text-brand-secondary hover:text-brand-primary transition-colors dir-ltr block text-right">
                                        support@ala-albab.com
                                    </a>
                                </div>
                            </div>

                            {/* Address Card */}
                            <div className="group flex items-center gap-5 p-5 rounded-[20px] bg-white border border-gray-100 shadow-[0_2px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_2px_20px_rgba(0,0,0,0.06)] transition-all duration-300">
                                <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center flex-shrink-0">
                                    <MapPin className="w-6 h-6 text-orange-600" />
                                </div>
                                <div>
                                    <p className="text-gray-400 text-xs font-bold mb-1">
                                        {isRTL ? 'العنوان' : 'Our Location'}
                                    </p>
                                    <p className="text-base font-bold text-brand-secondary">
                                        {isRTL ? 'الرياض، المملكة العربية السعودية' : 'Riyadh, Saudi Arabia'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Visual/Map Placeholder */}
                    <div className={`relative ${isRTL ? 'order-2' : 'order-2'}`}>
                        <div className="relative aspect-square rounded-[3rem] bg-gray-50 overflow-hidden border-4 border-white shadow-2xl">
                            {/* Dot Pattern Background */}
                            <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#e2e8f0 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>

                            {/* Decorative Dots */}
                            <div className="absolute top-1/3 left-1/3 w-3 h-3 bg-yellow-400 rounded-full"></div>
                            <div className="absolute bottom-1/3 right-1/4 w-2 h-2 bg-brand-primary rounded-full"></div>

                            {/* Floating Info Card */}
                            <div className="absolute bottom-8 left-8 right-8 bg-white p-5 rounded-[20px] shadow-lg border border-gray-50 flex items-center justify-between">
                                <div>
                                    <p className="text-brand-secondary font-bold text-base mb-0.5">
                                        {isRTL ? 'ساعات العمل' : 'Working Hours'}
                                    </p>
                                    <p className="text-gray-400 text-xs">
                                        {isRTL ? 'يومياً من 9 صباحاً - 10 مساءً' : 'Daily 9:00 AM - 10:00 PM'}
                                    </p>
                                </div>
                                <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-white shadow-md hover:scale-110 transition-transform cursor-pointer">
                                    <ArrowLeft className={`w-5 h-5 ${isRTL ? '' : 'rotate-180'}`} />
                                </div>
                            </div>
                        </div>

                        {/* Soft Glow Behind */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-yellow-400/10 rounded-full blur-3xl -z-10"></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
