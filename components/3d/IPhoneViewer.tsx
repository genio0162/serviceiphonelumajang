'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

interface ModelConfig {
  path: string
  scale: number
  position: { desktop: [number, number, number]; mobile: [number, number, number] }
  rotation: [number, number, number]
}

const modelConfigs: Record<string, ModelConfig> = {
  hero: {
    path: '/models/iPhone_16_Pro.glb',
    scale: 2.5,
    position: { desktop: [2.5, 0, 0], mobile: [0, 0, 0] },
    rotation: [0, -0.5, 0.05],
  },
  cracked: {
    path: '/models/iPhone_17_Pro.glb',
    scale: 2.5,
    position: { desktop: [2.5, 0, 0], mobile: [0, 0, 0] },
    rotation: [0, 0.5, 0],
  },
  back: {
    path: '/models/iphone_air.glb',
    scale: 2.5,
    position: { desktop: [-2.5, 0, 0], mobile: [0, 0, 0] },
    rotation: [0, 3.5, 0],
  },
}

export default function IPhoneViewer() {
  const containerRef = useRef<HTMLDivElement>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const modelsRef = useRef<Record<string, THREE.Group>>({})
  const animationIdRef = useRef<number>(0)
  const activeModelRef = useRef<string>('hero')
  const mountedRef = useRef(false)

  const [isLoading, setIsLoading] = useState(true)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    // Prevent double initialization in React Strict Mode
    if (mountedRef.current) return
    if (!containerRef.current) return
    mountedRef.current = true

    const container = containerRef.current
    const isMob = window.innerWidth < 768
    setIsMobile(isMob)

    // ============ SCENE ============
    const scene = new THREE.Scene()
    sceneRef.current = scene

    // ============ CAMERA ============
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    )
    camera.position.set(0, 0, 10)
    camera.lookAt(0, 0, 0)
    cameraRef.current = camera

    // ============ RENDERER ============
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    })

    // Set size BEFORE appending to DOM
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.2

    // Append to DOM
    container.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // ============ LIGHTING ============
    scene.add(new THREE.AmbientLight(0xffffff, 1))

    const light1 = new THREE.DirectionalLight(0xffffff, 2)
    light1.position.set(5, 5, 5)
    scene.add(light1)

    const light2 = new THREE.DirectionalLight(0xffffff, 1)
    light2.position.set(-5, 5, 5)
    scene.add(light2)

    const light3 = new THREE.DirectionalLight(0xffffff, 0.5)
    light3.position.set(0, -5, 5)
    scene.add(light3)

    // ============ ANIMATION LOOP - START IMMEDIATELY ============
    let animationRunning = true

    const animate = () => {
      if (!animationRunning) return
      animationIdRef.current = requestAnimationFrame(animate)

      const time = Date.now() * 0.001
      const activeKey = activeModelRef.current
      const group = modelsRef.current[activeKey]

      if (group && group.visible) {
        const config = modelConfigs[activeKey]
        if (config) {
          const currentIsMobile = window.innerWidth < 768
          const baseY = currentIsMobile ? config.position.mobile[1] : config.position.desktop[1]
          group.position.y = baseY + Math.sin(time * 0.8) * 0.08
          group.rotation.y += 0.003
        }
      }

      renderer.render(scene, camera)
    }

    // Start animation loop immediately (even before models load)
    animate()

    // ============ LOAD MODELS ============
    const gltfLoader = new GLTFLoader()
    let loadedCount = 0
    const totalModels = Object.keys(modelConfigs).length

    Object.entries(modelConfigs).forEach(([key, config]) => {
      gltfLoader.load(
        config.path,
        (gltf) => {
          const model = gltf.scene

          // Calculate bounds
          const box = new THREE.Box3().setFromObject(model)
          const size = box.getSize(new THREE.Vector3())
          const center = box.getCenter(new THREE.Vector3())
          const maxDim = Math.max(size.x, size.y, size.z)
          const finalScale = (1 / maxDim) * config.scale

          // Create group and center model
          const group = new THREE.Group()
          model.position.set(-center.x, -center.y, -center.z)
          group.add(model)

          // Apply transforms
          group.scale.setScalar(finalScale)
          const pos = isMob ? config.position.mobile : config.position.desktop
          group.position.set(pos[0], pos[1], pos[2])
          group.rotation.set(config.rotation[0], config.rotation[1], config.rotation[2])

          // Fix materials
          model.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) {
              const mesh = child as THREE.Mesh
              mesh.frustumCulled = false
              if (mesh.material) {
                const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
                materials.forEach((mat) => {
                  mat.side = THREE.DoubleSide
                  mat.needsUpdate = true
                })
              }
            }
          })

          // Hide initially (hero will be shown)
          group.visible = key === 'hero'

          scene.add(group)
          modelsRef.current[key] = group

          loadedCount++

          // When all models loaded
          if (loadedCount === totalModels) {
            activeModelRef.current = 'hero'
            setIsLoading(false)
          }
        },
        undefined,
        (error) => {
          console.error(`Error loading ${config.path}:`, error)
          loadedCount++
          if (loadedCount === totalModels) {
            setIsLoading(false)
          }
        }
      )
    })

    // ============ RESIZE HANDLER ============
    const handleResize = () => {
      const width = window.innerWidth
      const height = window.innerHeight
      const currentIsMobile = width < 768

      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
      setIsMobile(currentIsMobile)

      // Update model positions
      Object.entries(modelsRef.current).forEach(([key, group]) => {
        const config = modelConfigs[key]
        const pos = currentIsMobile ? config.position.mobile : config.position.desktop
        group.position.set(pos[0], pos[1], pos[2])
      })
    }

    window.addEventListener('resize', handleResize)

    // ============ CLEANUP ============
    return () => {
      animationRunning = false
      cancelAnimationFrame(animationIdRef.current)
      window.removeEventListener('resize', handleResize)

      Object.values(modelsRef.current).forEach((group) => {
        group.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh
            mesh.geometry?.dispose()
            const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
            materials.forEach(m => m?.dispose())
          }
        })
      })

      renderer.dispose()
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }

      mountedRef.current = false
    }
  }, [])

  // ============ SCROLL HANDLER ============
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const midScreen = scrollY + window.innerHeight * 0.5

      const sections = document.querySelectorAll('section[data-model]')
      let newActiveModel = 'hero'

      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect()
        const secTop = rect.top + scrollY
        const secBottom = secTop + rect.height

        if (midScreen >= secTop && midScreen <= secBottom) {
          const dataModel = sec.getAttribute('data-model')
          if (dataModel && modelConfigs[dataModel]) {
            newActiveModel = dataModel
          }
        }
      })

      if (newActiveModel !== activeModelRef.current) {
        // Hide all models
        Object.values(modelsRef.current).forEach((group) => {
          group.visible = false
        })

        // Show new active model
        const group = modelsRef.current[newActiveModel]
        if (group) {
          const config = modelConfigs[newActiveModel]
          const pos = isMobile ? config.position.mobile : config.position.desktop
          group.position.set(pos[0], pos[1], pos[2])
          group.rotation.set(config.rotation[0], config.rotation[1], config.rotation[2])
          group.visible = true
          activeModelRef.current = newActiveModel
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // Call once on mount

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [isMobile])

  return (
    <>
      {isLoading && (
        <div className="fixed inset-0 bg-black z-[9999] flex flex-col justify-center items-center">
          <i className="fab fa-apple text-6xl mb-6 text-white" />
          <div className="apple-loader mb-4" />
          <div className="text-[10px] tracking-[0.3em] text-gray-500 font-mono">
            LOADING 3D MODELS...
          </div>
        </div>
      )}
      <div
        ref={containerRef}
        id="canvas-wrapper"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 5,
          pointerEvents: 'none',
          opacity: isLoading ? 0 : 1,
          transition: 'opacity 0.3s ease-in-out',
        }}
      />
    </>
  )
}
