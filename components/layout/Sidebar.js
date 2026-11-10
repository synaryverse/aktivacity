'use client'
import { useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV = [
    { label: 'Home', href: '/', match: (p) => p === '/' },
    { label: 'About', href: '/about', match: (p) => p.startsWith('/about') },
    { label: 'Blog', href: '/blogs/', match: (p) => p.startsWith('/blog') },
    { label: 'Services', href: '/services', match: (p) => p.startsWith('/services') },
]

export const SOCIAL = [
    {
        label: 'Facebook', href: 'https://www.facebook.com/share/1AJRGVWCLc/?mibextid=wwXIfr',
        icon: <svg width="14" height="16" viewBox="0 0 10 16" fill="currentColor"><path d="M8.72266 9L9.16703 6.10437H6.38859V4.22531C6.38859 3.43313 6.77672 2.66094 8.02109 2.66094H9.28422V0.195625C9.28422 0.195625 8.13797 0 7.04203 0C4.75391 0 3.25828 1.38688 3.25828 3.8975V6.10437H0.714844V9H3.25828V16H6.38859V9H8.72266Z" /></svg>,
    },
    {
        label: 'X', href: 'https://x.com/aktivacity',
        icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M14.3553 4.74149C14.3655 4.88362 14.3655 5.02577 14.3655 5.1679C14.3655 9.5029 11.066 14.4978 5.03553 14.4978C3.17766 14.4978 1.45178 13.9597 0 13.0258C0.263969 13.0562 0.51775 13.0664 0.791875 13.0664C2.32484 13.0664 3.73603 12.5486 4.86294 11.6654C3.42131 11.6349 2.21319 10.6907 1.79694 9.39124C2 9.42168 2.20303 9.44199 2.41625 9.44199C2.71066 9.44199 3.00509 9.40137 3.27919 9.33034C1.77666 9.02574 0.649719 7.70596 0.649719 6.11205V6.07146C1.08625 6.31512 1.59391 6.4674 2.13194 6.48768C1.24869 5.89884 0.670031 4.89377 0.670031 3.75671C0.670031 3.14759 0.832437 2.58921 1.11672 2.1019C2.73094 4.09174 5.15734 5.39121 7.87812 5.53337C7.82737 5.28971 7.79691 5.03593 7.79691 4.78212C7.79691 2.97499 9.25884 1.50293 11.0761 1.50293C12.0202 1.50293 12.873 1.89887 13.472 2.53846C14.2131 2.39634 14.9238 2.12221 15.5532 1.74659C15.3096 2.50802 14.7918 3.14762 14.1116 3.55368C14.7715 3.48265 15.4111 3.29987 15.9999 3.04609C15.5533 3.6958 14.9949 4.27446 14.3553 4.74149Z" /></svg>,
    },
    {
        label: 'LinkedIn', href: 'https://www.linkedin.com/company/aktivacity/',
        icon: <svg width="15" height="16" viewBox="0 0 14 16" fill="currentColor"><path d="M3.13375 13.9997H0.23125V4.65281H3.13375V13.9997ZM1.68094 3.37781C0.752813 3.37781 0 2.60906 0 1.68094C0 1.23513 0.177098 0.807572 0.492335 0.492335C0.807572 0.177098 1.23513 0 1.68094 0C2.12675 0 2.5543 0.177098 2.86954 0.492335C3.18478 0.807572 3.36188 1.23513 3.36188 1.68094C3.36188 2.60906 2.60875 3.37781 1.68094 3.37781ZM13.9969 13.9997H11.1006V9.44969C11.1006 8.36531 11.0787 6.97469 9.59156 6.97469C8.0825 6.97469 7.85125 8.15281 7.85125 9.37156V13.9997H4.95188V4.65281H7.73562V5.92781H7.77625C8.16375 5.19344 9.11031 4.41844 10.5225 4.41844C13.46 4.41844 14 6.35281 14 8.86531V13.9997H13.9969Z" /></svg>,
    },
    {
        label: 'TikTok', href: 'https://www.tiktok.com/@aktivacity?_t=ZS-90YJD1zzVfL&_r=1',
        icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M21 8.5C19.56 8.5 18.23 8.03 17.12 7.24V15.5C17.12 19.08 14.2 22 10.62 22C7.04 22 4.12 19.08 4.12 15.5C4.12 12.54 6.16 10.02 8.94 9.21V11.5C7.71 12.15 6.87 13.4 6.87 14.87C6.87 16.93 8.56 18.62 10.62 18.62C12.68 18.62 14.37 16.93 14.37 14.87V2H17.12C17.12 3.64 18.48 5 20.12 5H21V8.5Z" /></svg>,
    },
]

export default function Sidebar({ isSidebar, handleSidebar }) {
    const pathname = usePathname() || '/'

    useEffect(() => {
        if (!isSidebar) return
        const onKey = (e) => { if (e.key === 'Escape') handleSidebar() }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [isSidebar, handleSidebar])

    return (
        <>
            <div className={`sbm-backdrop${isSidebar ? ' is-open' : ''}`} onClick={handleSidebar} aria-hidden="true" />
            <aside className={`sbm-panel${isSidebar ? ' is-open' : ''}`} data-lenis-prevent aria-label="Menu" aria-hidden={!isSidebar}>
                <div className="sbm-head">
                    <Link href="/" className="sbm-logo" onClick={handleSidebar}>
                        <img src="/assets/img/logo/aktivacity.png" alt="Aktivacity" />
                    </Link>
                    <button type="button" className="sbm-close" onClick={handleSidebar} aria-label="Close menu">
                        <i className="fas fa-times" />
                    </button>
                </div>

                <p className="sbm-about sbm-item">
                    Aktivacity is a dynamic IT company specializing in web, app, and software development. We empower businesses with innovative digital solutions that drive growth and efficiency.
                </p>

                <nav className="sbm-nav sbm-mobile-only" aria-label="Main">
                    {NAV.map((n, i) => (
                        <Link key={n.href} href={n.href} onClick={handleSidebar} className={`sbm-link sbm-item${n.match(pathname) ? ' is-active' : ''}`} style={{ '--d': `${0.1 + i * 0.05}s` }}>
                            <span className="sbm-num">{String(i + 1).padStart(2, '0')}</span>
                            <span className="sbm-label">{n.label}</span>
                            <i className="fas fa-arrow-up sbm-arrow" />
                        </Link>
                    ))}
                </nav>

                <div className="sbm-contacts sbm-item" style={{ '--d': '0.3s' }}>
                    <div className="sbm-row">
                        <div className="sbm-k">Address</div>
                        <div className="sbm-v">133-C, 4th Floor, Main Ittehad Road, Phase 2, DHA, Karachi</div>
                    </div>
                    <div className="sbm-row">
                        <div className="sbm-k">Email</div>
                        <a className="sbm-v sbm-mail" href="mailto:support@aktivacity.com">support@aktivacity.com</a>
                    </div>
                </div>

                <div className="sbm-foot sbm-item" style={{ '--d': '0.48s' }}>
                    <ul className="sbm-social">
                        {SOCIAL.map((s) => (
                            <li key={s.label}>
                                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>{s.icon}</a>
                            </li>
                        ))}
                    </ul>
                    <Link href="/contact" onClick={handleSidebar} className="sbm-cta">
                        Let&apos;s Talk
                        <i className="fas fa-arrow-up" />
                    </Link>
                </div>
            </aside>

            <style jsx global>{`
                .sbm-backdrop { position: fixed; inset: 0; z-index: 99998; background: rgba(0, 0, 0, 0.5); opacity: 0; visibility: hidden; transition: opacity 0.4s ease, visibility 0.4s ease; }
                .sbm-backdrop.is-open { opacity: 1; visibility: visible; }
                .sbm-panel { --hair: rgba(255, 255, 255, 0.12); position: fixed; top: 0; right: 0; bottom: 0; z-index: 99999; width: min(380px, 100vw); padding: 24px 32px 32px; overflow-y: auto; background: var(--surface); color: var(--ink); transform: translateX(100%); transition: transform 0.55s cubic-bezier(0.16, 1, 0.3, 1); display: flex; flex-direction: column; scrollbar-width: none; }
                [data-theme="light"] .sbm-panel { --hair: rgba(17, 15, 12, 0.12); box-shadow: -24px 0 48px rgba(17, 15, 12, 0.1); }
                .sbm-panel.is-open { transform: none; }
                .sbm-panel::-webkit-scrollbar { display: none; }

                .sbm-item { opacity: 0; transform: translateY(12px); transition: opacity 0.5s ease, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1); transition-delay: var(--d, 0.08s); }
                .sbm-panel.is-open .sbm-item { opacity: 1; transform: none; }

                .sbm-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; }
                .sbm-logo img { height: 92px; width: auto; margin: -22px 0 -22px -32px; display: block; }
                [data-theme="light"] .sbm-logo img { filter: invert(1); }
                .sbm-close { width: 40px; height: 40px; border-radius: 50%; border: 1px solid var(--hair); background: transparent; color: var(--ink); display: grid; place-items: center; font-size: 15px; cursor: pointer; transition: background 0.3s ease, color 0.3s ease, border-color 0.3s ease; }
                .sbm-close:hover { background: var(--ink); border-color: var(--ink); color: var(--surface); }

                .sbm-about { color: var(--ink-muted); font-size: 14.5px; line-height: 1.75; margin: 0 0 28px; }

                .sbm-nav { display: flex; flex-direction: column; border-top: 1px solid var(--hair); margin-bottom: 8px; }
                @media (min-width: 992px) { .sbm-mobile-only { display: none; } }
                .sbm-link { display: flex; align-items: center; gap: 14px; padding: 12px 2px; border-bottom: 1px solid var(--hair); color: var(--ink) !important; text-decoration: none; }
                .sbm-num { font-size: 12px; font-weight: 500; color: var(--ink-muted); width: 20px; }
                .sbm-label { font-size: 20px; font-weight: 500; line-height: 1.1; }
                .sbm-arrow { margin-left: auto; font-size: 12px; transform: rotate(60deg); opacity: 0; transition: opacity 0.3s ease, transform 0.3s ease; }
                .sbm-link:hover .sbm-arrow, .sbm-link.is-active .sbm-arrow { opacity: 1; transform: rotate(90deg); }
                .sbm-link.is-active .sbm-num { color: var(--ink); }

                .sbm-contacts { border-top: 1px solid var(--hair); }
                .sbm-row { padding: 18px 0; border-bottom: 1px solid var(--hair); }
                .sbm-k { font-size: 11px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: var(--ink-muted); margin-bottom: 6px; }
                .sbm-v { font-size: 15px; line-height: 1.55; color: var(--ink); }
                .sbm-mail { display: inline-block; text-decoration: none; color: var(--ink) !important; background-image: linear-gradient(#e9fe49, #e9fe49); background-size: 0% 2px; background-position: 0 100%; background-repeat: no-repeat; transition: background-size 0.35s ease; }
                .sbm-mail:hover { background-size: 100% 2px; }

                .sbm-foot { margin-top: auto; padding-top: 28px; }
                .sbm-social { list-style: none; margin: 0 0 18px; padding: 0; display: flex; gap: 8px; }
                .sbm-social a { width: 40px; height: 40px; border-radius: 50%; border: 1px solid var(--hair); display: grid; place-items: center; color: var(--ink) !important; transition: background 0.3s ease, color 0.3s ease, border-color 0.3s ease; }
                .sbm-social a:hover { background: #e9fe49; border-color: #e9fe49; color: #0a0a0a !important; }
                .sbm-cta { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; padding: 13px 20px; border-radius: 100px; border: 1px solid var(--ink); background: transparent; color: var(--ink) !important; font-size: 15px; font-weight: 500; text-decoration: none; transition: background 0.3s ease, color 0.3s ease, border-color 0.3s ease; }
                .sbm-cta i { font-size: 12px; transform: rotate(60deg); transition: transform 0.3s ease; }
                .sbm-cta:hover { background: #e9fe49; border-color: #e9fe49; color: #0a0a0a !important; }
                .sbm-cta:hover i { transform: rotate(90deg); }
                @media (max-width: 480px) { .sbm-panel { padding: 20px 22px 26px; } }
            `}</style>
        </>
    )
}
