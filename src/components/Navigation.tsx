'use client';

import Image from 'next/image';

interface NavigationProps {
    isRTL: boolean;
    currentLang: 'ar' | 'en';
    onLanguageChange: (lang: 'ar' | 'en') => void;
}

export default function Navigation({ isRTL, currentLang, onLanguageChange }: NavigationProps) {
    const menuItems = isRTL
        ? ['الرئيسية', 'القائمة', 'الخدمات', 'من نحن', 'تواصل معنا']
        : ['Home', 'Menu', 'Service', 'About us', 'Contacts'];

    return (
        <nav className="bg-brand-cream py-4 px-6 sticky top-0 z-50 shadow-sm">
            <div className="container mx-auto max-w-7xl flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center">
                    <Image
                        src="/logo.png"
                        alt="على الباب"
                        width={120}
                        height={60}
                        className="h-12 w-auto"
                        priority
                    />
                </div>

                {/* Menu Items */}
                <ul className="hidden md:flex items-center gap-8">
                    {menuItems.map((item, index) => (
                        <li key={index}>
                            <a
                                href="#"
                                className={`text-gray-800 hover:text-brand-primary font-medium transition-colors ${index === 0 ? 'text-brand-primary font-semibold' : ''
                                    }`}
                            >
                                {item}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Language Switcher */}
                <div className="bg-white rounded-lg shadow-md p-1 flex items-center gap-1">
                    <button
                        onClick={() => onLanguageChange('ar')}
                        className={`px-4 py-2 rounded-md font-semibold text-sm transition-all ${currentLang === 'ar'
                                ? 'bg-brand-primary text-white'
                                : 'text-gray-600 hover:bg-gray-100'
                            }`}
                    >
                        عربي
                    </button>
                    <button
                        onClick={() => onLanguageChange('en')}
                        className={`px-4 py-2 rounded-md font-semibold text-sm transition-all ${currentLang === 'en'
                                ? 'bg-brand-primary text-white'
                                : 'text-gray-600 hover:bg-gray-100'
                            }`}
                    >
                        EN
                    </button>
                </div>
            </div>
        </nav>
    );
}
