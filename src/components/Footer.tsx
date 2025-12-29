'use client';

import Image from 'next/image';
import { Twitter, Instagram, Facebook, MessageCircle, Send } from 'lucide-react';
import { Translations } from '@/lib/translations/ar';

interface FooterProps {
    t: Translations;
    isRTL: boolean;
}

export default function Footer({ t, isRTL }: FooterProps) {
    const companyLinks = isRTL
        ? ['لماذا على الباب؟', 'شارك معنا', 'من نحن', 'الأسئلة الشائعة']
        : ['Why Foody?', 'Partner with us', 'About us', 'FAQ'];

    const supportLinks = isRTL
        ? ['الحساب', 'مركز الدعم', 'ملاحظات', 'تواصل معنا']
        : ['Account', 'Support center', 'Feedback', 'Contacts'];

    return (
        <footer className="bg-brand-light-yellow py-16 px-6">
            <div className="container mx-auto max-w-7xl">
                <div className="grid md:grid-cols-4 gap-12 mb-12">
                    {/* Logo and Description */}
                    <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
                        <div className="mb-6">
                            <Image
                                src="/logo.png"
                                alt="على الباب"
                                width={120}
                                height={60}
                                className="h-12 w-auto"
                            />
                        </div>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            {isRTL
                                ? 'نوصل ليك أي حاجة داخل المدينة بسرعة وأمان'
                                : 'We will fill your tummy with delicious food with fast delivery.'
                            }
                        </p>
                        {/* Social Icons */}
                        <div className="flex gap-3">
                            <button className="w-10 h-10 bg-white hover:bg-brand-primary hover:text-white rounded-lg flex items-center justify-center transition-colors">
                                <Twitter className="w-5 h-5" />
                            </button>
                            <button className="w-10 h-10 bg-white hover:bg-brand-blue hover:text-white rounded-lg flex items-center justify-center transition-colors">
                                <Instagram className="w-5 h-5" />
                            </button>
                            <button className="w-10 h-10 bg-white hover:bg-brand-secondary hover:text-white rounded-lg flex items-center justify-center transition-colors">
                                <Facebook className="w-5 h-5" />
                            </button>
                            <button className="w-10 h-10 bg-white hover:bg-brand-accent hover:text-white rounded-lg flex items-center justify-center transition-colors">
                                <MessageCircle className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    {/* Company Links */}
                    <div className={`${isRTL ? 'text-right md:text-center' : 'text-left md:text-center'}`}>
                        <h4 className="font-bold text-brand-secondary text-lg mb-6">
                            {isRTL ? 'الشركة' : 'Company'}
                        </h4>
                        <ul className="space-y-3">
                            {companyLinks.map((link, index) => (
                                <li key={index}>
                                    <a href="#" className="text-gray-600 hover:text-brand-primary transition-colors">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support Links */}
                    <div className={`${isRTL ? 'text-right md:text-center' : 'text-left md:text-center'}`}>
                        <h4 className="font-bold text-brand-secondary text-lg mb-6">
                            {isRTL ? 'الدعم' : 'Support'}
                        </h4>
                        <ul className="space-y-3">
                            {supportLinks.map((link, index) => (
                                <li key={index}>
                                    <a href="#" className="text-gray-600 hover:text-brand-primary transition-colors">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Stay Connected */}
                    <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
                        <h4 className="font-bold text-brand-secondary text-lg mb-6">
                            {isRTL ? 'ابق على تواصل' : 'Stay connected'}
                        </h4>
                        <p className="text-gray-600 mb-4">
                            {isRTL
                                ? 'سؤال أو ملاحظة؟ نحب أن نسمع منك.'
                                : 'Question or feedback? We would love to hear from you.'
                            }
                        </p>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder={isRTL ? 'البريد الإلكتروني' : 'Email address'}
                                className={`flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-brand-primary ${isRTL ? 'text-right' : 'text-left'}`}
                            />
                            <button className="w-12 h-12 bg-brand-primary hover:bg-brand-primary-hover rounded-lg flex items-center justify-center transition-colors">
                                <Send className="w-5 h-5 text-white" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
