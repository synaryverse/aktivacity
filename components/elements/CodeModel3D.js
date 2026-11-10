'use client'
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import gsap from 'gsap'

const LIME = 0xe9fe49
const PAD = 1.7          // canvas is bigger than its hero box so nothing gets cut off
const CAM_Z = 10 * PAD   // ...and the camera is pulled back by the same factor
const HIT_RADIUS = 0.42  // clickable area as a share of the box height

// What the laptop screen shows. Each line is a list of [text, colourKey] tokens.
const EDITOR = [
    [['import', 'k'], [' { build, deploy } ', 't'], ['from', 'k'], [" 'aktivacity'", 's']],
    [],
    [['const', 'k'], [' site ', 't'], ['=', 'p'], [' await ', 'k'], ['build', 'f'], ['({', 'p']],
    [['  design', 't'], [': ', 'p'], ["'modern'", 's'], [',', 'p']],
    [['  speed', 't'], [': ', 'p'], ["'blazing'", 's'], [',', 'p']],
    [['  seo', 't'], [': ', 'p'], ['true', 'k'], [',', 'p']],
    [['  mobile', 't'], [': ', 'p'], ['true', 'k'], [',', 'p']],
    [['})', 'p']],
    [],
    [['await ', 'k'], ['deploy', 'f'], ['(site)', 'p'], ['  // ship it', 'c']],
]
const TERMINAL = [
    [['$ ', 'k'], ['npm run build', 't']],
    [['  compiling 42 pages...', 'c']],
    [['✓ ', 'k'], ['Compiled successfully', 't']],
    [['✓ ', 'k'], ['Optimized images & code', 't']],
    [['✓ ', 'k'], ['Lighthouse  ', 't'], ['100', 'k'], [' / 100', 't']],
    [],
    [['$ ', 'k'], ['deploy --prod', 't']],
    [['→ ', 'k'], ['Live at ', 't'], ['aktivacity.com', 's']],
]
const COLORS = { k: '#e9fe49', t: '#f2f2f2', s: '#b9f5c9', f: '#ffffff', p: '#8a8a8a', c: '#6b6b6b' }
const TAGS = ['</>', '{ }', 'API', 'npm', '<div>', 'git push']

export default function CodeModel3D({ fallbackImage }) {
    const mountRef = useRef(null)
    const [failed, setFailed] = useState(false)

    useEffect(() => {
        const mount = mountRef.current
        if (!mount) return

        let renderer
        try {
            renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
        } catch (e) {
            setFailed(true)
            return
        }
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
        renderer.setClearColor(0x000000, 0)
        renderer.outputColorSpace = THREE.SRGBColorSpace
        renderer.toneMapping = THREE.NeutralToneMapping
        mount.appendChild(renderer.domElement)
        Object.assign(renderer.domElement.style, { display: 'block', position: 'absolute', pointerEvents: 'none' })

        const disposables = []
        const track = (o) => { disposables.push(o); return o }
        const rnd = gsap.utils.random

        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)
        camera.position.set(0, 0, CAM_Z)

        // ---------- studio environment for the metal reflections ----------
        const envScene = new RoomEnvironment()
        const stripGeo = track(new THREE.PlaneGeometry(1, 1))
        const stripMat = track(new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffffff).multiplyScalar(3), side: THREE.DoubleSide }))
        ;[[-6, 1, 2, 3, 10, Math.PI / 2], [6, -2, -2, 2, 8, -Math.PI / 2], [2, 6, 4, 7, 1.4, 0]].forEach(([x, y, z, w, h, ry]) => {
            const m = new THREE.Mesh(stripGeo, stripMat)
            m.position.set(x, y, z); m.scale.set(w, h, 1); m.rotation.y = ry
            envScene.add(m)
        })
        const pmrem = new THREE.PMREMGenerator(renderer)
        const envTex = pmrem.fromScene(envScene, 0.02).texture
        scene.environment = envTex

        // ---------- materials ----------
        const shell = track(new THREE.MeshPhysicalMaterial({ color: 0x1b1b1b, metalness: 0.85, roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.2, envMapIntensity: 1.2 }))
        const edgeMat = track(new THREE.LineBasicMaterial({ color: LIME, transparent: true, opacity: 0.6, toneMapped: false }))
        const keyMat = track(new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.2, roughness: 0.6 }))
        const padMat = track(new THREE.MeshStandardMaterial({ color: 0x262626, metalness: 0.5, roughness: 0.4 }))

        // ---------- laptop ----------
        const root = new THREE.Group()     // mouse lean + bob + intro
        const laptop = new THREE.Group()   // gentle turning
        root.add(laptop)
        scene.add(root)

        const BW = 3.3, BD = 2.25, BH = 0.14
        const baseGeo = track(new RoundedBoxGeometry(BW, BH, BD, 4, 0.06))
        const base = new THREE.Mesh(baseGeo, shell)
        base.add(new THREE.LineSegments(track(new THREE.EdgesGeometry(baseGeo, 40)), edgeMat))
        laptop.add(base)

        // keyboard: instanced keys that light up lime while "typing"
        const COLS = 13, ROWS = 4, KEY = 0.19, GAP = 0.04
        const keyGeo = track(new RoundedBoxGeometry(KEY, 0.045, KEY, 2, 0.02))
        const keys = new THREE.InstancedMesh(keyGeo, keyMat, COLS * ROWS)
        const keyGlow = new Float32Array(COLS * ROWS)
        const dummy = new THREE.Object3D()
        const keyOff = new THREE.Color(0x2b2b2b), keyOn = new THREE.Color(LIME), tmpColor = new THREE.Color()
        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                const i = r * COLS + c
                dummy.position.set(-((COLS - 1) * (KEY + GAP)) / 2 + c * (KEY + GAP), BH / 2 + 0.02, -0.72 + r * (KEY + GAP))
                dummy.updateMatrix()
                keys.setMatrixAt(i, dummy.matrix)
                keys.setColorAt(i, keyOff)
            }
        }
        laptop.add(keys)
        const pad = new THREE.Mesh(track(new THREE.PlaneGeometry(1.1, 0.62)), padMat)
        pad.rotation.x = -Math.PI / 2
        pad.position.set(0, BH / 2 + 0.002, 0.62)
        laptop.add(pad)

        // lid, hinged on the back edge
        const lid = new THREE.Group()
        lid.position.set(0, BH / 2, -BD / 2 + 0.04)
        laptop.add(lid)
        const LW = BW, LH = 2.15
        const lidGeo = track(new RoundedBoxGeometry(LW, LH, 0.08, 4, 0.05))
        const lidMesh = new THREE.Mesh(lidGeo, shell)
        lidMesh.position.y = LH / 2
        lidMesh.add(new THREE.LineSegments(track(new THREE.EdgesGeometry(lidGeo, 40)), edgeMat))
        lid.add(lidMesh)

        // live screen: a canvas drawn as a code editor / terminal
        const sc = document.createElement('canvas')
        sc.width = 1024; sc.height = 640
        const ctx = sc.getContext('2d')
        const screenTex = track(new THREE.CanvasTexture(sc))
        screenTex.colorSpace = THREE.SRGBColorSpace
        screenTex.anisotropy = 4
        const screen = new THREE.Mesh(track(new THREE.PlaneGeometry(LW - 0.22, LH - 0.24)), track(new THREE.MeshBasicMaterial({ map: screenTex, toneMapped: false })))
        screen.position.set(0, LH / 2, 0.042)
        lid.add(screen)
        // screen light on the keyboard
        const screenLight = new THREE.PointLight(LIME, 6, 4, 2)
        screenLight.position.set(0, 1.2, 0.6)
        lid.add(screenLight)

        const lineChars = (line) => line.reduce((n, [txt]) => n + txt.length, 0)
        const drawScreen = (lines, shownChars, title, cursorOn) => {
            ctx.fillStyle = '#0a0a0a'
            ctx.fillRect(0, 0, sc.width, sc.height)
            // window bar
            ctx.fillStyle = '#141414'
            ctx.fillRect(0, 0, sc.width, 54)
            ;['#e9fe49', '#3a3a3a', '#3a3a3a'].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(32 + i * 26, 27, 8, 0, Math.PI * 2); ctx.fill() })
            ctx.fillStyle = '#8a8a8a'
            ctx.font = '500 20px Consolas, "Courier New", monospace'
            ctx.fillText(title, 120, 34)
            // code
            ctx.font = '500 27px Consolas, "Courier New", monospace'
            let left = shownChars
            let lastX = 0, lastY = 0
            lines.forEach((line, li) => {
                const y = 108 + li * 50
                ctx.fillStyle = '#3d3d3d'
                ctx.fillText(String(li + 1).padStart(2, ' '), 22, y)
                let x = 84
                for (const [txt, ck] of line) {
                    if (left <= 0) break
                    const part = txt.slice(0, left)
                    left -= part.length
                    ctx.fillStyle = COLORS[ck] || COLORS.t
                    ctx.fillText(part, x, y)
                    x += ctx.measureText(part).width
                }
                if (left >= 0 && (li === 0 || lineChars(lines[li - 1]) >= 0)) { lastX = x; lastY = y }
                left -= 1 // newline
            })
            if (cursorOn) { ctx.fillStyle = '#e9fe49'; ctx.fillRect(lastX + 3, lastY - 24, 13, 30) }
            screenTex.needsUpdate = true
        }

        // ---------- floating code tags ----------
        const makeTag = (text) => {
            const c = document.createElement('canvas')
            const g = c.getContext('2d')
            g.font = '600 46px Consolas, "Courier New", monospace'
            const w = Math.ceil(g.measureText(text).width) + 64
            c.width = w; c.height = 84
            g.font = '600 46px Consolas, "Courier New", monospace'
            g.fillStyle = 'rgba(16,16,16,0.92)'
            g.strokeStyle = 'rgba(233,254,73,0.75)'
            g.lineWidth = 3
            const r = 40
            g.beginPath(); g.roundRect(2, 2, w - 4, 80, r); g.fill(); g.stroke()
            g.fillStyle = '#e9fe49'
            g.textBaseline = 'middle'
            g.fillText(text, 32, 44)
            const tex = track(new THREE.CanvasTexture(c))
            tex.colorSpace = THREE.SRGBColorSpace
            const sp = new THREE.Sprite(track(new THREE.SpriteMaterial({ map: tex, transparent: true, toneMapped: false })))
            sp.scale.set((w / 84) * 0.36, 0.36, 1)
            return sp
        }
        const tags = TAGS.map((text, i) => {
            const sp = makeTag(text)
            const a = (i / TAGS.length) * Math.PI * 2 + 0.3
            sp.userData = { a, r: rnd(2.5, 3.0), y: rnd(-0.9, 1.6), speed: rnd(0.08, 0.14), bob: rnd(0, Math.PI * 2) }
            root.add(sp)
            return sp
        })

        // ---------- lights ----------
        scene.add(new THREE.AmbientLight(0xffffff, 0.35))
        const key = new THREE.DirectionalLight(0xffffff, 1.8)
        key.position.set(-3, 5, 6)
        const rim = new THREE.PointLight(LIME, 14, 0, 2)
        rim.position.set(3, 2, -3)
        scene.add(key, rim)

        // ---------- theme ----------
        const applyTheme = () => {
            const light = document.documentElement.dataset.theme === 'light'
            shell.color.set(light ? 0xcfccc4 : 0x1b1b1b)
            shell.roughness = light ? 0.38 : 0.32
            edgeMat.color.set(light ? 0x110f0c : LIME)
            edgeMat.opacity = light ? 0.35 : 0.6
            keyOff.set(light ? 0xe8e5de : 0x2b2b2b)
            padMat.color.set(light ? 0xbdb9b0 : 0x262626)
            ;[shell, edgeMat, padMat].forEach((m) => { m.needsUpdate = true })
        }
        applyTheme()
        const themeObserver = new MutationObserver(applyTheme)
        themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

        // ---------- sizing ----------
        const resize = () => {
            const bw = mount.clientWidth || 1
            const bh = Math.round(bw * 0.92)
            const w = Math.round(bw * PAD), h = Math.round(bh * PAD)
            renderer.setSize(w, h, false)
            Object.assign(renderer.domElement.style, { width: w + 'px', height: h + 'px', left: Math.round((bw - w) / 2) + 'px', top: Math.round((bh - h) / 2) + 'px' })
            camera.aspect = w / h
            camera.updateProjectionMatrix()
        }
        resize()
        const ro = new ResizeObserver(resize)
        ro.observe(mount)

        // ---------- motion ----------
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        const BASE = { x: 0.32, y: -0.55 }
        laptop.rotation.set(BASE.x, BASE.y, 0)
        laptop.position.y = -0.55
        let turn
        const nextTurn = () => {
            turn = gsap.to(laptop.rotation, { x: BASE.x + rnd(-0.1, 0.12), y: BASE.y + rnd(-0.3, 0.45), duration: rnd(3.5, 5), ease: 'sine.inOut', onComplete: nextTurn })
        }
        if (!reduce) nextTurn()

        const LID_OPEN = -0.28
        lid.rotation.x = reduce ? LID_OPEN : Math.PI / 2 - 0.02 // closed, then opens on load
        const state = { intro: reduce ? 1 : 0.001 }
        if (!reduce) {
            gsap.to(state, { intro: 1, duration: 1.4, ease: 'expo.out', delay: 0.15 })
            gsap.to(lid.rotation, { x: LID_OPEN, duration: 1.6, ease: 'power3.inOut', delay: 0.5 })
        }

        // typing state
        let mode = 'editor'
        let shown = reduce ? 9999 : 0
        let hold = 0
        let lastTick = 0
        const lines = () => (mode === 'editor' ? EDITOR : TERMINAL)
        const total = () => lines().reduce((n, l) => n + lineChars(l) + 1, 0)
        const pressKey = () => { keyGlow[Math.floor(Math.random() * keyGlow.length)] = 1 }

        // ---------- hover label + click: editor <-> terminal ----------
        const label = document.createElement('span')
        label.className = 'sh-3d-label'
        label.textContent = 'Click to run'
        mount.appendChild(label)
        gsap.set(label, { xPercent: -50, yPercent: -50, scale: 0.6, autoAlpha: 0 })
        const labelX = gsap.quickTo(label, 'x', { duration: 0.35, ease: 'power3' })
        const labelY = gsap.quickTo(label, 'y', { duration: 0.35, ease: 'power3' })
        const showLabel = (on) => gsap.to(label, { autoAlpha: on ? 1 : 0, scale: on ? 1 : 0.6, duration: 0.3, ease: on ? 'back.out(2)' : 'power2.in', overwrite: 'auto' })
        let hovering = false
        const over = (e) => {
            const r = mount.getBoundingClientRect()
            const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2)
            const rad = r.height * HIT_RADIUS
            return dx * dx + dy * dy <= rad * rad
        }
        const onClick = (e) => {
            if (!over(e)) return
            mode = mode === 'editor' ? 'terminal' : 'editor'
            shown = reduce ? 9999 : 0
            hold = 0
            label.textContent = mode === 'editor' ? 'Click to run' : 'Click to edit'
            gsap.fromTo(label, { scale: 0.85 }, { scale: 1, duration: 0.35, ease: 'back.out(2)' })
            for (let i = 0; i < 10; i++) pressKey()
            if (!reduce) gsap.fromTo(lid.rotation, { x: LID_OPEN + 0.08 }, { x: LID_OPEN, duration: 0.6, ease: 'elastic.out(1, 0.5)' })
        }
        const onHover = (e) => {
            const o = over(e)
            const r = mount.getBoundingClientRect()
            const lx = e.clientX - r.left, ly = e.clientY - r.top - 22
            mount.style.cursor = o ? 'pointer' : 'default'
            if (o && !hovering) gsap.set(label, { x: lx, y: ly })
            labelX(lx); labelY(ly)
            if (o === hovering) return
            hovering = o
            showLabel(o)
        }
        const onLeave = () => { hovering = false; mount.style.cursor = 'default'; showLabel(false) }
        mount.addEventListener('click', onClick)
        mount.addEventListener('mousemove', onHover)
        mount.addEventListener('mouseleave', onLeave)

        const mouse = { x: 0, y: 0 }
        const onMove = (e) => { mouse.x = (e.clientX / window.innerWidth) - 0.5; mouse.y = (e.clientY / window.innerHeight) - 0.5 }
        if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !reduce) window.addEventListener('mousemove', onMove)

        let visible = true
        const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting })
        io.observe(mount)

        drawScreen(lines(), shown, 'site.js', true)

        const clock = new THREE.Clock()
        let raf = 0
        const loop = () => {
            raf = requestAnimationFrame(loop)
            if (!visible) return
            const dt = Math.min(clock.getDelta(), 0.05)
            const t = clock.elapsedTime

            // type a character every ~45ms; hold the finished screen, then retype
            if (t - lastTick > 0.045) {
                lastTick = t
                const max = total()
                if (shown < max) {
                    shown += 1
                    if (Math.random() < 0.6) pressKey()
                } else if (!reduce) {
                    hold += 0.045
                    if (hold > 3.2) { shown = 0; hold = 0 }
                }
                drawScreen(lines(), shown, mode === 'editor' ? 'site.js' : 'terminal', Math.floor(t * 2.2) % 2 === 0)
            }

            // key glow fades back to dark
            for (let i = 0; i < keyGlow.length; i++) {
                if (keyGlow[i] > 0) keyGlow[i] = Math.max(0, keyGlow[i] - dt * 3)
                tmpColor.copy(keyOff).lerp(keyOn, keyGlow[i])
                keys.setColorAt(i, tmpColor)
            }
            keys.instanceColor.needsUpdate = true

            // tags drift around the laptop
            tags.forEach((sp) => {
                const u = sp.userData
                if (!reduce) u.a += u.speed * dt
                sp.position.set(Math.cos(u.a) * u.r, u.y + Math.sin(t * 0.9 + u.bob) * 0.12, Math.sin(u.a) * 1.4)
            })

            root.scale.setScalar(state.intro)
            if (!reduce) root.position.y = Math.sin(t * 0.8) * 0.07
            root.rotation.y += ((mouse.x * 0.4) - root.rotation.y) * 0.05
            root.rotation.x += ((mouse.y * 0.25) - root.rotation.x) * 0.05
            renderer.render(scene, camera)
        }
        loop()

        return () => {
            cancelAnimationFrame(raf)
            if (turn) turn.kill()
            gsap.killTweensOf([state, laptop.rotation, lid.rotation, label])
            label.remove()
            mount.removeEventListener('click', onClick)
            mount.removeEventListener('mousemove', onHover)
            mount.removeEventListener('mouseleave', onLeave)
            window.removeEventListener('mousemove', onMove)
            ro.disconnect(); io.disconnect(); themeObserver.disconnect()
            keys.dispose()
            disposables.forEach((d) => d.dispose && d.dispose())
            envScene.traverse((n) => { if (n.geometry) n.geometry.dispose(); if (n.material && n.material.dispose) n.material.dispose() })
            envTex.dispose(); pmrem.dispose(); renderer.dispose()
            if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement)
        }
    }, [])

    if (failed) {
        return fallbackImage ? <img src={fallbackImage} alt="" aria-hidden="true" className="sh-hand sh-hand-still" /> : null
    }
    return <div ref={mountRef} className="sh-3d-canvas" aria-hidden="true" />
}
