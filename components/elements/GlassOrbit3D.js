'use client'
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import gsap from 'gsap'

const LIME = 0xe9fe49
const RADIUS = 1.75
const BALL_FILL = 0.325 // ball radius as a share of the hero box height
const PAD = 1.7         // canvas is this much bigger than the hero box so opened shards never get cut off
const CAM_Z = 10 * PAD  // camera pulled back by the same factor, so the ball keeps its size

/**
 * About-hero 3D model: a faceted lime glass ball that stays in the hero.
 * Click it and it bursts open into its glass facets (core + wireframe revealed);
 * click again and the facets fly back together. Hovering teases it open slightly.
 * Falls back to the flat image if WebGL is unavailable.
 */
export default function GlassOrbit3D({ fallbackImage }) {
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
        renderer.toneMapping = THREE.NeutralToneMapping // keeps the brand lime saturated
        renderer.toneMappingExposure = 1
        mount.appendChild(renderer.domElement)
        // oversized canvas centred on the hero box; clicks go to the box underneath
        Object.assign(renderer.domElement.style, { display: 'block', position: 'absolute', pointerEvents: 'none' })

        const disposables = []
        const track = (o) => { disposables.push(o); return o }

        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)
        camera.position.set(0, 0, CAM_Z)

        // ---------- Environment (neutral white light; the glass alone is lime) ----------
        const envScene = new RoomEnvironment()
        const stripGeo = track(new THREE.PlaneGeometry(1, 1))
        const stripA = track(new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffffff).multiplyScalar(3), side: THREE.DoubleSide }))
        const stripB = track(new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffffff).multiplyScalar(2.2), side: THREE.DoubleSide }))
        const addStrip = (mat, x, y, z, w, h, ry) => {
            const m = new THREE.Mesh(stripGeo, mat)
            m.position.set(x, y, z); m.scale.set(w, h, 1); m.rotation.y = ry
            envScene.add(m)
        }
        addStrip(stripA, -6, -1, 2, 3, 10, Math.PI / 2)
        addStrip(stripA, 6, -2, -2, 2, 8, -Math.PI / 2)
        addStrip(stripA, 0, -6, 3, 10, 2, 0)
        addStrip(stripB, 2, 6, 4, 7, 1.4, 0)
        addStrip(stripB, -4, 3, -5, 4, 1, 0)
        const pmrem = new THREE.PMREMGenerator(renderer)
        const envTex = pmrem.fromScene(envScene, 0.015).texture
        scene.environment = envTex

        const makeGlow = (stops) => {
            const c = document.createElement('canvas')
            c.width = c.height = 256
            const g = c.getContext('2d')
            const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128)
            stops.forEach(([p, col]) => grad.addColorStop(p, col))
            g.fillStyle = grad
            g.fillRect(0, 0, 256, 256)
            return track(new THREE.CanvasTexture(c))
        }
        const auraTex = makeGlow([[0, 'rgba(233,254,73,0.5)'], [0.3, 'rgba(233,254,73,0.16)'], [0.6, 'rgba(233,254,73,0.03)'], [0.8, 'rgba(233,254,73,0)'], [1, 'rgba(233,254,73,0)']])
        const dotTex = makeGlow([[0, 'rgba(250,255,200,1)'], [0.3, 'rgba(233,254,73,0.6)'], [1, 'rgba(233,254,73,0)']])
        // light theme: solid black dots (glowing lime dots vanish on a light background)
        const darkDotTex = makeGlow([[0, 'rgba(0,0,0,1)'], [0.35, 'rgba(0,0,0,0.85)'], [0.6, 'rgba(0,0,0,0.2)'], [1, 'rgba(0,0,0,0)']])

        // ---------- Scene graph ----------
        const root = new THREE.Group()    // mouse lean + gentle bob + intro scale
        const spinner = new THREE.Group() // continuous turning
        root.add(spinner)
        scene.add(root)

        const auraMat = track(new THREE.SpriteMaterial({ map: auraTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false }))
        const aura = new THREE.Sprite(auraMat)
        aura.scale.setScalar(RADIUS * 4.2)
        aura.position.z = -1.5
        root.add(aura)

        // Inner core + wireframe (white, reads as lime through the lime glass)
        const coreMat = track(new THREE.MeshBasicMaterial({ color: 0xfffbe8, toneMapped: false }))
        const wireMat = track(new THREE.LineBasicMaterial({ color: 0xffffff, toneMapped: false }))
        const core = new THREE.Mesh(track(new THREE.IcosahedronGeometry(RADIUS * 0.34, 3)), coreMat)
        const innerWireSrc = new THREE.IcosahedronGeometry(RADIUS * 0.62, 1)
        const innerWire = new THREE.LineSegments(track(new THREE.EdgesGeometry(innerWireSrc)), wireMat)
        innerWireSrc.dispose()
        spinner.add(core, innerWire)

        // ---------- Facets: every triangle of the ball moves on its own ----------
        const ico = new THREE.IcosahedronGeometry(RADIUS, 2)
        const A = Float32Array.from(ico.attributes.position.array)
        ico.dispose()
        const T = A.length / 9

        const rnd = gsap.utils.random
        const cen = [], fly = [], axes = [], spins = []
        for (let t = 0; t < T; t++) {
            const c = [0, 1, 2].map((k) => (A[t * 9 + k] + A[t * 9 + 3 + k] + A[t * 9 + 6 + k]) / 3)
            cen.push(c)
            const l = Math.hypot(c[0], c[1], c[2]) || 1
            const d = [c[0] / l + rnd(-0.25, 0.25), c[1] / l + rnd(-0.25, 0.25), c[2] / l + rnd(-0.25, 0.25)]
            const dl = Math.hypot(d[0], d[1], d[2]) || 1
            const dist = RADIUS * rnd(0.22, 0.62) // opens to roughly 1.4x the ball
            fly.push([d[0] / dl * dist, d[1] / dl * dist, d[2] / dl * dist])
            axes.push(new THREE.Vector3(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)).normalize())
            spins.push(rnd(0.8, 2.4) * (Math.random() < 0.5 ? -1 : 1))
        }

        const shellGeo = track(new THREE.BufferGeometry())
        const pos = new Float32Array(A)
        shellGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
        shellGeo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(A.length), 3))
        const linePos = new Float32Array(T * 18)
        const lineGeo = track(new THREE.BufferGeometry())
        lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3))

        const glass = track(new THREE.MeshPhysicalMaterial({
            color: LIME,
            metalness: 0,
            roughness: 0.05,
            transmission: 1,
            thickness: 2.6,
            ior: 1.6,
            dispersion: 0.15,
            iridescence: 0.15,
            iridescenceIOR: 1.3,
            iridescenceThicknessRange: [200, 400],
            clearcoat: 1,
            clearcoatRoughness: 0.02,
            specularIntensity: 0.8,
            specularColor: new THREE.Color(0xffffff),
            attenuationColor: new THREE.Color(0xffffff),
            attenuationDistance: Infinity,
            envMapIntensity: 1.4,
            flatShading: true,
            side: THREE.DoubleSide,
        }))
        const shell = new THREE.Mesh(shellGeo, glass)
        shell.frustumCulled = false
        const edgeMat = track(new THREE.LineBasicMaterial({ color: LIME, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }))
        const edges = new THREE.LineSegments(lineGeo, edgeMat)
        edges.frustumCulled = false
        spinner.add(shell, edges)

        const q4 = new THREE.Quaternion()
        const v = new THREE.Vector3()
        const EDGE_IDX = [0, 1, 1, 2, 2, 0]
        let lastOpen = -1
        const applyOpen = (o) => {
            if (Math.abs(o - lastOpen) < 0.0003) return
            lastOpen = o
            for (let t = 0; t < T; t++) {
                const c = cen[t], f = fly[t]
                const cx = c[0] + f[0] * o, cy = c[1] + f[1] * o, cz = c[2] + f[2] * o
                q4.setFromAxisAngle(axes[t], spins[t] * o)
                for (let k = 0; k < 3; k++) {
                    const i = t * 9 + k * 3
                    v.set(A[i] - c[0], A[i + 1] - c[1], A[i + 2] - c[2]).applyQuaternion(q4)
                    pos[i] = cx + v.x; pos[i + 1] = cy + v.y; pos[i + 2] = cz + v.z
                }
                const p = t * 9, l = t * 18
                for (let k = 0; k < 6; k++) {
                    const src = p + EDGE_IDX[k] * 3
                    linePos[l + k * 3] = pos[src]; linePos[l + k * 3 + 1] = pos[src + 1]; linePos[l + k * 3 + 2] = pos[src + 2]
                }
            }
            shellGeo.attributes.position.needsUpdate = true
            lineGeo.attributes.position.needsUpdate = true
        }
        applyOpen(0)

        // Dust ring
        const DUST = 260
        const dustPos = new Float32Array(DUST * 3)
        for (let i = 0; i < DUST; i++) {
            const a = Math.random() * Math.PI * 2
            const r = RADIUS * (1.45 + Math.random() * 0.55)
            dustPos[i * 3] = Math.cos(a) * r
            dustPos[i * 3 + 1] = (Math.random() - 0.5) * 0.35
            dustPos[i * 3 + 2] = Math.sin(a) * r
        }
        const dustGeo = track(new THREE.BufferGeometry())
        dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3))
        const dustMat = track(new THREE.PointsMaterial({ map: dotTex, size: 0.09, sizeAttenuation: true, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }))
        // Follow the site theme toggle (<html data-theme="light">).
        // Dark theme: lime glass, white core, glowing lime details.
        // Light theme: glossy black glass, black core + wireframe (white vanished on
        // the light background), lime facet edges, no additive glow.
        const applyTheme = () => {
            const light = document.documentElement.dataset.theme === 'light'

            glass.color.set(light ? 0x141414 : LIME)
            glass.transmission = light ? 0.3 : 1
            glass.metalness = light ? 0.15 : 0
            glass.roughness = light ? 0.08 : 0.05
            glass.envMapIntensity = light ? 1.1 : 1.4
            glass.iridescence = light ? 0.05 : 0.15

            coreMat.color.set(light ? 0x0a0a0a : 0xfffbe8)
            wireMat.color.set(light ? 0x2a2a2a : 0xffffff)

            edgeMat.color.set(LIME)
            edgeMat.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending
            edgeMat.opacity = light ? 0.9 : 0.5

            aura.visible = !light

            dustMat.map = light ? darkDotTex : dotTex
            dustMat.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending
            dustMat.size = light ? 0.07 : 0.09

            ;[glass, coreMat, wireMat, edgeMat, dustMat].forEach((m) => { m.needsUpdate = true })
        }
        applyTheme()
        const themeObserver = new MutationObserver(applyTheme)
        themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

        const dustTilt = new THREE.Group()
        dustTilt.rotation.set(0.32, 0, -0.38)
        const dust = new THREE.Points(dustGeo, dustMat)
        dustTilt.add(dust)
        root.add(dustTilt)

        // Lights for facet sparkle
        scene.add(new THREE.AmbientLight(0xffffff, 0.15))
        const key = new THREE.DirectionalLight(0xffffff, 1.6)
        key.position.set(-3, 4, 6)
        const fillA = new THREE.PointLight(0xffffff, 18, 0, 2)
        fillA.position.set(3, -2.5, 3)
        const fillB = new THREE.PointLight(0xffffff, 10, 0, 2)
        fillB.position.set(-3.5, 1, -2)
        scene.add(key, fillA, fillB)

        // ---------- Sizing ----------
        const resize = () => {
            const bw = mount.clientWidth || 1
            const bh = Math.round(bw * 0.92)
            const w = Math.round(bw * PAD)
            const h = Math.round(bh * PAD)
            renderer.setSize(w, h, false)
            Object.assign(renderer.domElement.style, {
                width: w + 'px',
                height: h + 'px',
                left: Math.round((bw - w) / 2) + 'px',
                top: Math.round((bh - h) / 2) + 'px',
            })
            camera.aspect = w / h
            camera.updateProjectionMatrix()
        }
        resize()
        const ro = new ResizeObserver(resize)
        ro.observe(mount)

        // ---------- Motion ----------
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        const spin = { x: 0.12, y: 0.25, z: 0.04 }
        let drift
        const nextDrift = () => {
            drift = gsap.to(spin, { x: rnd(-0.35, 0.35), y: rnd(-0.45, 0.45), z: rnd(-0.15, 0.15), duration: rnd(3, 5), ease: 'sine.inOut', onComplete: nextDrift })
        }
        if (!reduce) nextDrift()

        const state = { open: 0, intro: reduce ? 1 : 0.001 }
        if (!reduce) gsap.to(state, { intro: 1, duration: 1.6, ease: 'expo.out', delay: 0.2 })

        // ---------- Hover label that follows the cursor ----------
        const label = document.createElement('span')
        label.className = 'sh-3d-label'
        label.textContent = 'Click it'
        mount.appendChild(label)
        gsap.set(label, { xPercent: -50, yPercent: -50, scale: 0.6, autoAlpha: 0 })
        const labelX = gsap.quickTo(label, 'x', { duration: 0.35, ease: 'power3' })
        const labelY = gsap.quickTo(label, 'y', { duration: 0.35, ease: 'power3' })
        const showLabel = (on) => gsap.to(label, { autoAlpha: on ? 1 : 0, scale: on ? 1 : 0.6, duration: 0.3, ease: on ? 'back.out(2)' : 'power2.in', overwrite: 'auto' })

        // ---------- Click to open / close, hover tease ----------
        let isOpen = false
        let hovering = false
        const setOpen = (target, duration, ease) => gsap.to(state, { open: target, duration, ease, overwrite: 'auto' })
        const overBall = (e) => {
            const r = mount.getBoundingClientRect()
            const dx = e.clientX - (r.left + r.width / 2)
            const dy = e.clientY - (r.top + r.height / 2)
            const radiusPx = r.height * BALL_FILL * (1 + state.open * 0.45)
            return dx * dx + dy * dy <= radiusPx * radiusPx
        }
        const onClick = (e) => {
            if (!overBall(e)) return
            isOpen = !isOpen
            label.textContent = isOpen ? 'Click to close' : 'Click it'
            gsap.fromTo(label, { scale: 0.85 }, { scale: 1, duration: 0.35, ease: 'back.out(2)' })
            if (isOpen) setOpen(1, reduce ? 0.01 : 1.3, 'expo.out')
            else setOpen(hovering ? 0.08 : 0, reduce ? 0.01 : 1.1, 'power3.inOut')
        }
        const onHover = (e) => {
            const over = overBall(e)
            const r = mount.getBoundingClientRect()
            const lx = e.clientX - r.left, ly = e.clientY - r.top - 22 // sits just above the cursor
            mount.style.cursor = over ? 'pointer' : 'default'
            if (over && !hovering) gsap.set(label, { x: lx, y: ly })
            labelX(lx); labelY(ly)
            if (over === hovering) return
            hovering = over
            showLabel(over)
            if (!isOpen && !reduce) setOpen(over ? 0.08 : 0, 0.6, 'power2.out')
        }
        const onLeave = () => {
            hovering = false
            mount.style.cursor = 'default'
            showLabel(false)
            if (!isOpen && !reduce) setOpen(0, 0.6, 'power2.out')
        }
        mount.addEventListener('click', onClick)
        mount.addEventListener('mousemove', onHover)
        mount.addEventListener('mouseleave', onLeave)

        const mouse = { x: 0, y: 0 }
        const onMove = (e) => { mouse.x = (e.clientX / window.innerWidth) - 0.5; mouse.y = (e.clientY / window.innerHeight) - 0.5 }
        const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
        if (fine && !reduce) window.addEventListener('mousemove', onMove)

        let visible = true
        const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting })
        io.observe(mount)

        const clock = new THREE.Clock()
        let raf = 0
        const loop = () => {
            raf = requestAnimationFrame(loop)
            if (!visible) return
            const dt = Math.min(clock.getDelta(), 0.05)
            const t = clock.elapsedTime
            const o = state.open

            applyOpen(o)
            root.scale.setScalar(state.intro)

            if (!reduce) {
                // opened: turns a little slower so the pieces can be seen
                const k = 1 - o * 0.5
                spinner.rotation.x += spin.x * dt * k
                spinner.rotation.y += spin.y * dt * k
                spinner.rotation.z += spin.z * dt * k
                innerWire.rotation.y -= 0.5 * dt
                innerWire.rotation.x += 0.2 * dt
                dust.rotation.y += 0.08 * dt
                root.position.y = Math.sin(t * 0.8) * 0.08
            }
            const pulse = reduce ? 1 : 1 + Math.sin(t * 1.6) * 0.06
            core.scale.setScalar(pulse * (1 + o * 0.25))
            innerWire.scale.setScalar(1 + o * 0.15)
            auraMat.opacity = (0.85 + (reduce ? 0 : Math.sin(t * 1.2) * 0.15)) * (1 + o * 0.2)

            root.rotation.y += ((mouse.x * 0.5) - root.rotation.y) * 0.05
            root.rotation.x += ((mouse.y * 0.35) - root.rotation.x) * 0.05
            renderer.render(scene, camera)
        }
        loop()

        return () => {
            cancelAnimationFrame(raf)
            if (drift) drift.kill()
            gsap.killTweensOf([spin, state, label])
            label.remove()
            mount.removeEventListener('click', onClick)
            mount.removeEventListener('mousemove', onHover)
            mount.removeEventListener('mouseleave', onLeave)
            window.removeEventListener('mousemove', onMove)
            ro.disconnect()
            io.disconnect()
            themeObserver.disconnect()
            disposables.forEach((d) => d.dispose && d.dispose())
            envScene.traverse((n) => { if (n.geometry) n.geometry.dispose(); if (n.material && n.material.dispose) n.material.dispose() })
            envTex.dispose()
            pmrem.dispose()
            renderer.dispose()
            if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement)
        }
    }, [])

    if (failed) {
        return <img src={fallbackImage} alt="" aria-hidden="true" className="sh-hand sh-hand-still" />
    }
    return <div ref={mountRef} className="sh-3d-canvas" aria-hidden="true" />
}
