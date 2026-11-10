'use client'
import Link from 'next/link'
import dynamic from 'next/dynamic'

// three.js models are client-only and only loaded on pages that use them
const GlassOrbit3D = dynamic(() => import('./GlassOrbit3D'), { ssr: false })
const CodeModel3D = dynamic(() => import('./CodeModel3D'), { ssr: false })
const MODELS = { ball: GlassOrbit3D, code: CodeModel3D }

/**
 * Split hero for the Services page: copy on the left, glowing-orb hand on the right
 * over a neon wave. Stays dark in both themes.
 */
export default function ServicesHero({ title, subtitle, primaryLabel = 'Explore Services', primaryTarget = '#core-services', secondaryLabel = 'Get In Touch', secondaryHref = '/contact', handImage, floating = false, still = false, centered = false, spin3d = false, model = 'ball', body, primaryEvent, imageWidth }) {
    const Model = MODELS[model] || GlassOrbit3D
    const goTo = (e) => {
        e.preventDefault()
        // e.g. 'openQuoteModal' opens the site-wide "Get A Quote" popup instead of scrolling
        if (primaryEvent) { window.dispatchEvent(new Event(primaryEvent)); return }
        const el = document.querySelector(primaryTarget)
        if (!el) return
        if (window.__lenis) window.__lenis.scrollTo(el, { offset: -70, duration: 1.4 })
        else el.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <div className={`sh-root${spin3d ? ' sh-has-3d' : ''}`}>
            <div className={`sh-hand-wrap${centered ? ' sh-hand-centered' : ''}`} style={imageWidth ? { width: imageWidth } : undefined}>
                {spin3d ? (
                    <Model fallbackImage={handImage} />
                ) : (
                    <img src={handImage} alt="" aria-hidden="true" className={`sh-hand${floating ? ' sh-hand-float' : ''}${still ? ' sh-hand-still' : ''}`} />
                )}
            </div>
            <div className="container sh-container">
                <div className="row">
                    <div className="col-lg-6">
                        <h1 className="sh-title" dangerouslySetInnerHTML={{ __html: title }} />
                        {subtitle && <p className="sh-sub">{subtitle}</p>}
                        {body && <p className="sh-body">{body}</p>}
                        <div className="sh-actions">
                            <a href={primaryTarget} onClick={goTo} className="sh-btn sh-btn-primary">
                                {primaryLabel}
                                <i className="fas fa-arrow-up" aria-hidden="true" />
                            </a>
                            <Link href={secondaryHref} className="sh-btn sh-btn-ghost">{secondaryLabel}</Link>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx global>{`
                .sh-root { position: relative; width: 100%; min-height: 100vh; display: flex; align-items: center; padding: 120px 0 80px; overflow: hidden; background: var(--surface); }
                .sh-container { position: relative; z-index: 3; }
                .sh-wave { position: absolute; left: -16%; top: 8%; width: 130%; max-width: none; -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 22%, #000 78%, transparent 100%); mask-image: linear-gradient(to bottom, transparent 0%, #000 22%, #000 78%, transparent 100%); opacity: 0.8; z-index: 1; pointer-events: none; mix-blend-mode: screen; animation: sh-in-left 1.4s cubic-bezier(0.16, 1, 0.3, 1) both; }
                .sh-hand-wrap { position: absolute; right: -3%; top: 57%; width: min(57vw, 900px); z-index: 2; pointer-events: none; transform: translateY(-50%); }
                .sh-hand { display: block; width: 100%; max-width: none; -webkit-mask-image: linear-gradient(to bottom, #000 80%, transparent 100%); mask-image: linear-gradient(to bottom, #000 80%, transparent 100%); mix-blend-mode: screen; animation: sh-in-right 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.15s both; }
                .sh-title { animation: sh-up 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both; color: var(--ink); font-size: clamp(2rem, 3.4vw, 3.2rem); font-weight: 500; line-height: 1.15; margin: 0 0 28px; }
                .sh-sub { animation: sh-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.4s both; color: var(--ink-muted); font-size: 20px; line-height: 1.6; max-width: 520px; margin: 0 0 40px; }
                .sh-sub:has(+ .sh-body) { margin-bottom: 18px; }
                .sh-body { animation: sh-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.48s both; color: var(--ink-muted); font-size: 16px; line-height: 1.7; max-width: 560px; margin: 0 0 36px; opacity: 0.85; }
                .sh-actions { display: flex; flex-wrap: wrap; gap: 12px; }
                .sh-btn { animation: sh-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) both; display: inline-flex; align-items: center; gap: 8px; padding: 10px 22px; border-radius: 100px; font-size: 14px; font-weight: 500; text-decoration: none; transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), background 0.3s ease, color 0.3s ease, border-color 0.3s ease; }
                .sh-btn:hover { transform: translateY(-3px); }
                .sh-btn-primary { animation-delay: 0.55s; }
                .sh-btn-ghost { animation-delay: 0.67s; }
                @keyframes sh-up { from { opacity: 0; transform: translateY(34px); } to { opacity: 1; transform: none; } }
                @keyframes sh-in-right { from { opacity: 0; transform: translateX(90px); } to { opacity: 1; transform: none; } }
                @keyframes sh-in-left { from { opacity: 0; transform: translateX(-60px); } to { opacity: 0.8; transform: none; } }
                .sh-hand-float { -webkit-mask-image: none; mask-image: none; animation: sh-in-right 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.15s both, sh-float 7s ease-in-out 1.4s infinite; }
                .sh-hand-centered { right: auto; left: calc(50% + min(330px, 24vw)); transform: translate(-50%, -50%); }
                .sh-3d-canvas { width: 100%; aspect-ratio: 1 / 0.92; animation: sh-fade 1.2s ease 0.2s both; }
                .sh-3d-canvas canvas { display: block; }
                /* 3D ball is clickable: let clicks pass through the full-width text container */
                .sh-has-3d .sh-3d-canvas { pointer-events: auto; position: relative; }
                .sh-3d-label { position: absolute; top: 0; left: 0; z-index: 2; pointer-events: none; white-space: nowrap; padding: 4px 10px; border-radius: 100px; background: #e9fe49; color: #0a0a0a; font-size: 10px; line-height: 1.4; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; box-shadow: 0 4px 14px rgba(233,254,73,0.3); visibility: hidden; opacity: 0; }
                @media (hover: none) { .sh-3d-label { display: none; } }
                .sh-has-3d .sh-container { pointer-events: none; }
                .sh-has-3d .sh-container .row > * { pointer-events: auto; }
                @keyframes sh-fade { from { opacity: 0; } to { opacity: 1; } }
                .sh-hand-still { -webkit-mask-image: none; mask-image: none; animation: none; }
                @keyframes sh-float { 0%, 100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-22px) rotate(2.5deg); } }
                .sh-btn-primary { background: #e9fe49; color: #000 !important; }
                .sh-btn-primary i { font-size: 12px; transform: rotate(60deg); transition: transform 0.35s ease; }
                .sh-btn-primary:hover i { transform: rotate(90deg); }
                .sh-btn-ghost { border: 1px solid color-mix(in srgb, var(--ink) 40%, transparent); color: var(--ink) !important; }
                .sh-btn-ghost:hover { border-color: var(--accent-text); color: var(--accent-text) !important; }
                [data-theme="light"] .sh-hand { mix-blend-mode: normal; }

                @media (max-width: 991px) {
                    .sh-root { flex-direction: column; align-items: stretch; justify-content: center; }
                }
                @media (max-width: 991px) {
                    .sh-root { padding: 130px 0 70px; }
                    .sh-hand-wrap { width: 105vw !important; right: -20%; opacity: 0.4; }
                    .sh-hand-centered { left: 50%; right: auto; width: 90vw !important; }
                    .sh-wave { left: -10%; width: 130%; }
                    .sh-sub { font-size: 17px; }
                }
            `}</style>
        </div>
    )
}
