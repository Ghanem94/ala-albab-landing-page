'use client';

interface LanguageSwitcherProps {
    currentLang: 'ar' | 'en';
    onLanguageChange: (lang: 'ar' | 'en') => void;
}

export default function LanguageSwitcher({ currentLang, onLanguageChange }: LanguageSwitcherProps) {
    return (
        <div className="fixed top-20 right-6 z-40 bg-white rounded-lg shadow-md p-1 flex items-center gap-1">
            <button
                onClick={() => onLanguageChange('ar')}
                className={`px-4 py-2 rounded-md font-semibold text-sm transition-all ${currentLang === 'ar'
                        ? 'bg-[#F4B41A] text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
            >
                عربي
            </button>
            <button
                onClick={() => onLanguageChange('en')}
                className={`px-4 py-2 rounded-md font-semibold text-sm transition-all ${currentLang === 'en'
                        ? 'bg-[#F4B41A] text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
            >
                EN
            </button>
        </div>
    );
}
