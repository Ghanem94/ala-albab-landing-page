'use client';

import { Bot } from 'lucide-react';

interface FloatingWhatsAppButtonProps {
    isRTL: boolean;
}

export default function FloatingWhatsAppButton({ isRTL }: FloatingWhatsAppButtonProps) {
    const whatsappNumber = "1234567890";

    return (
        <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`fixed bottom-8 ${isRTL ? 'left-8' : 'right-8'} z-50 group`}
            aria-label="Contact us on WhatsApp"
        >
            <div className="relative">
                {/* Main Button */}
                <div className="w-16 h-16 bg-brand-primary hover:bg-brand-secondary rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-105 border-4 border-white/20">
                    <Bot className="w-8 h-8 text-white" />
                </div>

                {/* Online Indicator */}
                <div className="absolute top-1 right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-sm animate-pulse"></div>

                {/* Tooltip */}
                <div className={`absolute bottom-full mb-4 ${isRTL ? 'left-0' : 'right-0'} bg-white text-brand-secondary px-5 py-2.5 rounded-2xl text-sm font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-xl border border-gray-100 transform translate-y-2 group-hover:translate-y-0 flex items-center gap-2`}>
                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    {isRTL ? 'المساعد الذكي' : 'Smart Assistant'}
                </div>
            </div>
        </a>
    );
}
