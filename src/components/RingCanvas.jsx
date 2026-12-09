import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

const MODEL_URL = '/models/ring.glb'
const TURNS = 3 // full rotations from the top to the bottom of the page
const LEAN_LEFT = 12 * (Math.PI / 180) // tilt of the ring towards the left, in radians

// Small fixed canvas in the bottom-right corner, in front of the content. The ring spins as the page scrolls.
export default function RingCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.outputColorSpace = THREE.SRGBColorSpace

    const scene = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(renderer)
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture // reflections for gold and diamond
    const key = new THREE.DirectionalLight(0xffffff, 1.5)
    key.position.set(2, 3, 4)
    scene.add(key)

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
    camera.position.set(0, 0, 4)

    const pivot = new THREE.Group() // rotated on scroll
    scene.add(pivot)

    const resize = () => {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resize()
    window.addEventListener('resize', resize)

    let disposed = false
    new GLTFLoader().load(MODEL_URL, (gltf) => {
      if (disposed) return
      const model = gltf.scene
      // Center the model and scale it to a fixed size, whatever units the file uses.
      const box = new THREE.Box3().setFromObject(model)
      const size = box.getSize(new THREE.Vector3()).length()
      model.scale.setScalar(1.8 / size)
      const centered = new THREE.Box3().setFromObject(model).getCenter(new THREE.Vector3())
      model.position.sub(centered)
      pivot.add(model)
      gsap.to(canvas, { opacity: 1, duration: 1.2, ease: 'power2.out' })
    })

    let current = 0
    let raf
    const tick = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? window.scrollY / max : 0
      current += (progress - current) * 0.08 // ease toward the scroll position
      pivot.rotation.y = current * Math.PI * 2 * TURNS
      pivot.rotation.x = 0.35
      pivot.rotation.z = LEAN_LEFT
      renderer.render(scene, camera)
      raf = requestAnimationFrame(tick)
    }
    tick()

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      scene.traverse((o) => {
        o.geometry?.dispose()
        const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : []
        mats.forEach((m) => m.dispose())
      })
      pmrem.dispose()
      renderer.dispose()
    }
  }, [])

  return <canvas ref={canvasRef} className="ring-canvas" aria-hidden="true" />
}
