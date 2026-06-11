import { Suspense, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, RoundedBox, Html } from '@react-three/drei'
import * as THREE from 'three'

const H = 1.4, R = 0.55

/* glass shell — static */
function Glass({ position, tiltRef, label }) {
  const group = useRef()
  useFrame(() => { if (group.current && tiltRef) group.current.rotation.z = tiltRef.current })
  return (
    <group ref={group} position={position}>
      <mesh>
        <cylinderGeometry args={[R, R, H, 48, 1, true]} />
        <meshPhysicalMaterial color="#dbeafe" transparent opacity={0.16} roughness={0.04} metalness={0} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, -H / 2, 0]}>
        <cylinderGeometry args={[R, R, 0.05, 48]} />
        <meshPhysicalMaterial color="#dbeafe" transparent opacity={0.35} roughness={0.05} />
      </mesh>
      {label && (
        <Html position={[0, -H / 2 - 0.4, 0]} center distanceFactor={6}>
          <div style={{ color: '#fff', fontWeight: 700, fontSize: 13, whiteSpace: 'nowrap', textShadow: '0 1px 4px #000' }}>{label}</div>
        </Html>
      )}
    </group>
  )
}

/* liquid — height & color animated via ref */
function Liquid({ position, levelRef, color, colorRef, tiltRef }) {
  const mesh = useRef()
  useFrame(() => {
    if (!mesh.current) return
    const lvl = Math.max(0.0001, levelRef.current)
    mesh.current.scale.y = lvl
    mesh.current.position.y = -H / 2 + (H * lvl) / 2 + 0.04
    mesh.current.visible = lvl > 0.01
    if (colorRef) {
      mesh.current.material.color.copy(colorRef.current)
      mesh.current.material.emissive.copy(colorRef.current)
    }
  })
  return (
    <group position={position}>
      <mesh ref={mesh}>
        <cylinderGeometry args={[R * 0.9, R * 0.9, H, 48]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.45} roughness={0.2} metalness={0.1} />
      </mesh>
    </group>
  )
}

function Stream({ activeRef, color }) {
  const ref = useRef()
  useFrame((_, dt) => {
    if (!ref.current) return
    const want = activeRef.current ? 0.9 : 0
    ref.current.material.opacity += (want - ref.current.material.opacity) * Math.min(1, dt * 8)
    ref.current.visible = ref.current.material.opacity > 0.02
  })
  return (
    <mesh ref={ref} position={[-0.25, 0.55, 0]} rotation={[0, 0, -0.4]}>
      <cylinderGeometry args={[0.045, 0.07, 1.3, 12]} />
      <meshStandardMaterial color={color} transparent opacity={0} emissive={color} emissiveIntensity={0.5} />
    </mesh>
  )
}

function Scene({ phase, setStatus }) {
  const aLevel = useRef(0.6), bLevel = useRef(0.55), aTilt = useRef(0)
  const pouring = useRef(false)
  const bColor = useRef(new THREE.Color('#eab308'))
  const target = useRef(new THREE.Color('#eab308'))
  const local = useRef('idle')
  const clk = useRef(0)

  // sync external phase → internal
  if (phase === 'pour' && local.current === 'idle') { local.current = 'pouring'; pouring.current = true; clk.current = 0 }
  if (phase === 'reset') { local.current = 'idle'; pouring.current = false; aLevel.current = 0.6; bLevel.current = 0.55; aTilt.current = 0; bColor.current.set('#eab308'); target.current.set('#eab308') }

  useFrame((_, dt) => {
    if (local.current === 'pouring') {
      aTilt.current = Math.min(1.1, aTilt.current + dt * 1.5)
      if (aTilt.current > 0.5) {
        aLevel.current = Math.max(0, aLevel.current - dt * 0.5)
        bLevel.current = Math.min(0.95, bLevel.current + dt * 0.38)
      }
      if (aLevel.current <= 0.02) {
        local.current = 'reacting'; pouring.current = false; target.current.set('#22c55e'); clk.current = 0
        setStatus('reacting')
      }
    } else if (local.current === 'reacting') {
      bColor.current.lerp(target.current, Math.min(1, dt * 2.2))
      aTilt.current = Math.max(0, aTilt.current - dt * 1.3)
      clk.current += dt
      if (clk.current > 1.1) { local.current = 'done'; setStatus('done') }
    }
  })

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[4, 9, 6]} intensity={1.5} />
      <pointLight position={[-5, 3, -2]} intensity={0.6} color="#7c5cff" />
      <pointLight position={[3, 2, 4]} intensity={0.5} color="#22d3ee" />

      <RoundedBox args={[6, 0.3, 3]} radius={0.06} position={[0, -1.25, 0]}>
        <meshStandardMaterial color="#243056" roughness={0.7} />
      </RoundedBox>

      <group position={[0, -0.3, 0]}>
        <Glass position={[-1.3, 0, 0]} tiltRef={aTilt} label="A — ko'k eritma" />
        <Liquid position={[-1.3, 0, 0]} levelRef={aLevel} color="#2563eb" tiltRef={aTilt} />
        <Stream activeRef={pouring} color="#2563eb" />
        <Glass position={[1.0, 0, 0]} label="B — reaksiya" />
        <Liquid position={[1.0, 0, 0]} levelRef={bLevel} color="#eab308" colorRef={bColor} />
      </group>
    </>
  )
}

export default function Lab3D() {
  const [phase, setPhase] = useState('idle')
  const [status, setStatus] = useState('idle')

  const pour = () => { setPhase('pour'); setStatus('pouring') }
  const reset = () => { setPhase('reset'); setStatus('idle'); setTimeout(() => setPhase('idle'), 50) }

  return (
    <div className="flex h-full flex-col gap-4 lg:flex-row">
      <div className="relative min-h-[340px] flex-1 overflow-hidden rounded-2xl bg-gradient-to-b from-[#10183a] to-[#070a18]">
        <Canvas camera={{ position: [0, 1.4, 6], fov: 45 }} dpr={[1, 2]}>
          <Suspense fallback={null}>
            <Scene phase={phase} setStatus={setStatus} />
            <OrbitControls enablePan={false} minDistance={3.5} maxDistance={10} maxPolarAngle={Math.PI / 1.9} />
          </Suspense>
        </Canvas>
        <div className="pointer-events-none absolute left-3 top-3 rounded-lg bg-black/40 px-3 py-1 text-xs text-white/70">
          🖱️ Sahnani aylantirish uchun sichqoncha bilan suring
        </div>
      </div>

      <aside className="flex w-full flex-col gap-4 rounded-2xl bg-panel p-5 lg:w-80">
        <div>
          <h3 className="text-lg font-bold">⚗️ 3D Virtual Laboratoriya</h3>
          <p className="mt-1 text-sm text-white/60">Kimyoviy reaksiya tajribasi</p>
        </div>
        <div className="rounded-xl bg-card p-4 text-sm leading-relaxed text-white/80">
          <b className="text-brand-light">Tajriba:</b> A kolbadagi <b className="text-blue-400">ko'k eritma</b>ni B kolbadagi <b className="text-yellow-400">sariq eritma</b>ga quying. Reaksiya natijasida suyuqlik <b className="text-green-400">yashil</b> rangga aylanadi.
        </div>
        <div className="flex flex-col gap-2">
          <button onClick={pour} disabled={status !== 'idle'} className="rounded-xl bg-brand py-3 font-semibold transition hover:bg-brand-dark disabled:opacity-40">
            🧪 Quyish / Aralashtirish
          </button>
          <button onClick={reset} className="rounded-xl bg-card py-3 font-semibold text-white/80 hover:bg-card/70">
            ↻ Tajribani qaytarish
          </button>
        </div>
        <div className="mt-auto rounded-xl bg-card p-4 text-sm">
          <div className="mb-1 font-semibold text-white/70">Holat:</div>
          <Status status={status} />
        </div>
      </aside>
    </div>
  )
}

function Status({ status }) {
  const map = {
    idle: ['Tayyor', 'Quyish tugmasini bosing', 'text-white/60'],
    pouring: ["Quyilmoqda…", "Ko'k eritma B kolbaga oqmoqda", 'text-blue-400'],
    reacting: ['Reaksiya bormoqda ⚗️', "Rang o'zgaryapti…", 'text-yellow-400'],
    done: ['✅ Reaksiya tugadi', "Suyuqlik yashil rangga aylandi", 'text-green-400'],
  }
  const [t, s, c] = map[status] || map.idle
  return (<div><div className={`font-bold ${c}`}>{t}</div><div className="text-xs text-white/50">{s}</div></div>)
}
