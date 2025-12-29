# على الباب - Landing Page

A modern, professional, fully responsive landing page for a local delivery service built with Next.js, TypeScript, and Tailwind CSS.

## Features

- ✅ **Modern Tech Stack**: Next.js 14+ with App Router, TypeScript, Tailwind CSS
- ✅ **Bilingual Support**: Arabic (RTL) and English (LTR) with language switcher
- ✅ **Fully Responsive**: Mobile-first design that works on all devices
- ✅ **Brand Colors**: Extracted from logo - Yellow (#F4B41A), Navy (#1E3A8A), Red (#C8432E)
- ✅ **8 Components**: Hero, Services, Why Us, Partners, Contact, Footer, Language Switcher, Floating WhatsApp
- ✅ **SEO Optimized**: Proper meta tags and semantic HTML
- ✅ **Smooth Animations**: Fade-in, slide-up, and hover effects
- ✅ **Clean Code**: TypeScript, component-based architecture, no inline styles

## Project Structure

```
ala-albab-landing-page/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with SEO metadata
│   │   ├── page.tsx             # Main page with all sections
│   │   └── globals.css          # Global styles with Cairo font
│   ├── components/
│   │   ├── HeroSection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── WhyUsSection.tsx
│   │   ├── PartnersSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── Footer.tsx
│   │   ├── LanguageSwitcher.tsx
│   │   └── FloatingWhatsAppButton.tsx
│   └── lib/
│       └── translations/
│           ├── ar.ts            # Arabic translations
│           └── en.ts            # English translations
├── public/
│   └── logo.png                 # Brand logo
├── tailwind.config.ts           # Tailwind configuration with brand colors
└── tsconfig.json                # TypeScript configuration

```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Customization

### Update Contact Information

Edit the following files to update phone numbers and social media links:

- `src/components/HeroSection.tsx` - Lines 11-12
- `src/components/PartnersSection.tsx` - Line 11
- `src/components/ContactSection.tsx` - Lines 15-17
- `src/components/Footer.tsx` - Lines 12-13

Replace the placeholder values:
- `whatsappNumber`: Your WhatsApp number (format: 1234567890)
- `phoneNumber`: Your phone number
- `facebookUrl`: Your Facebook page URL

### Update Brand Colors

Edit `tailwind.config.ts` to change the color scheme:

```typescript
colors: {
  primary: {
    yellow: '#F4B41A',  // Your primary yellow
    navy: '#1E3A8A',    // Your navy blue
    red: '#C8432E',     // Your red accent
    blue: '#2563EB',    // Your blue accent
  },
},
```

### Add/Edit Content

All content is stored in translation files:
- Arabic: `src/lib/translations/ar.ts`
- English: `src/lib/translations/en.ts`

## Technologies Used

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Font**: Cairo (Google Fonts)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## License

This project is created for على الباب delivery service.

---

Built with ❤️ using Next.js and Tailwind CSS
