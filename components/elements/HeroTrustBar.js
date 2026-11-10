'use client'
import { SOCIAL } from '../layout/Sidebar'

const TRUST = [
    { icon: 'fa-users', value: '50+', label: 'Clients Served' },
    { icon: 'fa-rocket', value: '100+', label: 'Projects Delivered' },
    { icon: 'fa-calendar-alt', value: '5+', label: 'Years of Experience' },
]

/**
 * Trust strip pinned to the bottom of a hero: rating, clients, projects, experience, social links.
 * onMedia = the hero sits on a photo/video, so always use light text regardless of theme.
 */
export default function HeroTrustBar({ onMedia = false }) {
    return (
        <div className={`sh-trust${onMedia ? ' on-media' : ''}`}>
            <div className="container">
                <div className="sh-trust-row">
                    <div className="sh-trust-item">
                        <span className="sh-rating">
                            <span className="sh-stars" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <i key={i} className="fas fa-star" />)}</span>
                        </span>
                        <div className="sh-t-txt"><strong>5.0</strong><span>Client Rating</span></div>
                    </div>
                    {TRUST.map((t) => (
                        <div key={t.label} className="sh-trust-item">
                            <span className="sh-t-ico"><i className={`fas ${t.icon}`} /></span>
                            <div className="sh-t-txt"><strong>{t.value}</strong><span>{t.label}</span></div>
                        </div>
                    ))}
                    <ul className="sh-trust-social">
                        {SOCIAL.map((x) => (
                            <li key={x.label}><a href={x.href} target="_blank" rel="noopener noreferrer" aria-label={x.label}>{x.icon}</a></li>
                        ))}
                    </ul>
                </div>
            </div>

            <style jsx global>{`
                .sh-trust { position: absolute; left: 0; right: 0; bottom: 0; z-index: 12; padding-bottom: 26px; animation: sh-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.8s both; }
                .sh-trust-row { display: flex; align-items: center; justify-content: center; gap: 26px; padding-top: 22px; border-top: 1px solid color-mix(in srgb, var(--ink) 14%, transparent); }
                .sh-trust-item { display: flex; align-items: center; gap: 12px; position: relative; padding-right: 26px; }
                .sh-trust-item::after { content: ""; position: absolute; right: 0; top: 50%; width: 1px; height: 28px; transform: translateY(-50%); background: color-mix(in srgb, var(--ink) 16%, transparent); }
                .sh-rating { display: inline-flex; align-items: center; padding: 8px 14px; border-radius: 100px; border: 1px solid color-mix(in srgb, var(--ink) 18%, transparent); background: color-mix(in srgb, var(--ink) 4%, transparent); }
                .sh-stars { display: inline-flex; gap: 3px; }
                .sh-stars i { font-size: 12px; color: var(--accent-strong); }
                [data-theme="light"] .sh-stars i { color: #110f0c; }
                .sh-t-ico { width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; border: 1px solid color-mix(in srgb, var(--ink) 18%, transparent); background: color-mix(in srgb, var(--ink) 4%, transparent); color: var(--ink); font-size: 14px; flex-shrink: 0; }
                .sh-t-txt { display: flex; flex-direction: column; line-height: 1.25; }
                .sh-t-txt strong { color: var(--ink); font-size: 15px; font-weight: 600; }
                .sh-t-txt span { color: var(--ink-muted); font-size: 12.5px; }
                .sh-trust-social { list-style: none; margin: 0; padding: 0; display: flex; gap: 8px; }
                .sh-trust-social a { width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; border: 1px solid color-mix(in srgb, var(--ink) 18%, transparent); color: var(--ink) !important; transition: background 0.3s ease, color 0.3s ease, border-color 0.3s ease, transform 0.3s ease; }
                .sh-trust-social a:hover { background: #e9fe49; border-color: #e9fe49; color: #0a0a0a !important; transform: translateY(-2px); }

                .sh-trust.on-media { --ink: #fff; --ink-muted: rgba(255, 255, 255, 0.72); --accent-strong: #e9fe49; }
                [data-theme="light"] .sh-trust.on-media .sh-stars i { color: #e9fe49; }
                @media (max-width: 991px) {
                    .sh-trust-row { flex-wrap: wrap; justify-content: flex-start; row-gap: 14px; }
                    .sh-trust-item::after { display: none; }
                    .sh-trust-item { padding-right: 8px; }
                    .sh-trust { position: relative; margin-top: 40px; padding-bottom: 0; }
                }
            `}</style>
        </div>
    )
}
