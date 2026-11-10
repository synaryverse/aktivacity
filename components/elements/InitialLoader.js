'use client'
import { useEffect, useState } from 'react'
import Preloader from './Preloader'

/*
 * Shows the loader only when the website first loads (a full page load / refresh).
 * It lives in the root layout, which stays mounted while visitors move between
 * pages, so it never comes back on in-site navigation.
 *
 * It is rendered on the server, so it covers the page from the very first paint;
 * once the page has finished loading (and the intro has had a moment to play)
 * it completes the progress line, fades out and is removed.
 */
const MIN_SHOW_MS = 1800 // let the logo reveal finish before hiding
const FADE_MS = 600

export default function InitialLoader() {
    const [phase, setPhase] = useState('loading') // loading -> done -> gone

    useEffect(() => {
        const start = performance.now()
        let t1, t2

        const finish = () => {
            const wait = Math.max(0, MIN_SHOW_MS - (performance.now() - start))
            t1 = setTimeout(() => {
                setPhase('done')
                t2 = setTimeout(() => setPhase('gone'), FADE_MS)
            }, wait)
        }

        if (document.readyState === 'complete') finish()
        else window.addEventListener('load', finish, { once: true })

        return () => {
            window.removeEventListener('load', finish)
            clearTimeout(t1)
            clearTimeout(t2)
        }
    }, [])

    if (phase === 'gone') return null
    return <Preloader done={phase === 'done'} />
}
