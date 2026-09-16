import { Inter } from 'next/font/google'

export const metadata = {
    title: 'UI/UX Design Services in Karachi | Aktivacity',
    description: 'UI/UX design services in Karachi focused on improving usability, user experience, and conversions for websites and mobile apps.',
    alternates: { canonical: "https://aktivacity.com/services/ui-ux-design/" },
}

export default function RootLayout({ children }) {
    return <>{children}</>
}
