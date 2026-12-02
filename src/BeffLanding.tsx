import { useEffect, useRef, type CSSProperties } from 'react'

const services = [
  {
    name: 'Gestión de eventos',
    scope: 'Producción y logística',
    image: '/media/eventos.webp',
    description: 'Planificamos y coordinamos eventos corporativos desde la definición del concepto hasta la operación en sitio.',
  },
  {
    name: 'Consultoría estratégica',
    scope: 'Análisis y planificación',
    image: '/media/consultoria.webp',
    description: 'Ordenamos prioridades, evaluamos la viabilidad y trazamos una ruta de trabajo para tomar decisiones de inversión y operación.',
  },
  {
    name: 'Proyectos turísticos',
    scope: 'Desarrollo y hospitalidad',
    image: '/media/turismo.webp',
    description: 'Asesoramos el desarrollo de proyectos de turismo y hospitalidad considerando el territorio, la experiencia del visitante y la operación.',
  },
] as const

const process = [
  { name: 'Diagnóstico', description: 'Revisamos objetivos, contexto, recursos y restricciones para precisar el alcance del proyecto.' },
  { name: 'Planificación', description: 'Definimos prioridades, responsables, plazos y criterios de seguimiento.' },
  { name: 'Acompañamiento', description: 'Acompañamos las decisiones y la coordinación de los equipos a lo largo de la ejecución.' },
] as const

const navLinks = [
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Enfoque', href: '#enfoque' },
] as const

function useScrollDepth() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = root.current
    if (!element) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const scenes = Array.from(element.querySelectorAll<HTMLElement>('[data-depth]'))
    let frame: number | null = null

    const draw = () => {
      frame = null
      const height = window.innerHeight

      for (const scene of scenes) {
        const bounds = scene.getBoundingClientRect()
        const progress = (height / 2 - (bounds.top + bounds.height / 2)) / (height / 2 + bounds.height / 2)
        scene.style.setProperty('--scroll-depth', Math.max(-1, Math.min(1, progress)).toFixed(4))
      }
    }

    const queue = () => {
      if (!motion.matches && frame === null) frame = window.requestAnimationFrame(draw)
    }

    const updateMotion = () => {
      if (motion.matches) {
        if (frame !== null) window.cancelAnimationFrame(frame)
        frame = null
        scenes.forEach((scene) => scene.style.removeProperty('--scroll-depth'))
      } else {
        queue()
      }
    }

    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    motion.addEventListener('change', updateMotion)
    queue()

    return () => {
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
      motion.removeEventListener('change', updateMotion)
      if (frame !== null) window.cancelAnimationFrame(frame)
      scenes.forEach((scene) => scene.style.removeProperty('--scroll-depth'))
    }
  }, [])

  return root
}

function Brand({ light = false }: { light?: boolean }) {
  return (
    <a className="brand" href="#inicio" aria-label="BEFF Business, inicio">
      <img src={light ? '/media/beff-claro.webp' : '/media/beff-oscuro.webp'} alt="" width="119" height="36" />
      <span>Business</span>
    </a>
  )
}

export default function BeffLanding() {
  const root = useScrollDepth()

  return (
    <div ref={root} id="inicio" className="site">
      <a className="skip-link" href="#contenido">Ir al contenido</a>
      <header className="site-header shell">
        <Brand light />
        <nav className="navigation" aria-label="Principal">
          {navLinks.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
        </nav>
        
      </header>

      <main id="contenido">
        <section className="hero shell" aria-labelledby="hero-title" data-depth>
          <div className="hero-viewport">
            <img
              className="hero-image"
              src="/media/costa-1536.webp"
              srcSet="/media/costa-960.webp 960w, /media/costa-1536.webp 1536w"
              sizes="(min-width: 1300px) 1280px, 100vw"
              alt=""
              fetchPriority="high"
            />
            <div className="hero-shade" />
            <div className="hero-content">
              <p className="hero-label">Eventos <i /> Consultoría <i /> Turismo</p>
              <h1 id="hero-title">Territorios que<br /><em>conectan.</em></h1>
              <p className="hero-description">Gestionamos eventos y acompañamos proyectos turísticos desde la planificación hasta la ejecución.</p>
              <a className="button button-champagne" href="#servicios">Explorar servicios</a>
            </div>
            <a href="#turismo" className="feature-link">
              <img src="/media/turismo.webp" alt="" width="78" height="86" />
              <span><small>Área de práctica</small>Proyectos turísticos</span>
            </a>
          </div>
        </section>

        <section className="about content-shell" id="nosotros" aria-labelledby="about-title">
          <div>
            <p className="eyebrow">Sobre BEFF</p>
            <h2 id="about-title">Cada lugar tiene<br /> <em>su contexto.</em></h2>
          </div>
          <p>Trabajamos con organizaciones, inversionistas y desarrolladores para definir qué necesita un evento o un proyecto turístico, dónde tiene sentido realizarlo y cómo llevarlo a cabo.</p>
        </section>

        <section className="services shell" id="servicios" aria-labelledby="services-title">
          <div className="section-head">
            <div>
              <p className="eyebrow">Nuestros servicios</p>
              <h2 id="services-title">Tres formas de <em>acompañarte.</em></h2>
            </div>
          </div>
          <div className="service-grid">
            {services.map((service, index) => (
              <article id={index === 2 ? 'turismo' : undefined} className="service-scene" key={service.name} data-depth style={{ '--card-angle': index === 1 ? '-3deg' : '5deg' } as CSSProperties}>
                <div className="service-card">
                  <img src={service.image} width="600" height="660" alt="" loading="lazy" decoding="async" />
                  <div className="card-shade" />
                  <div className="card-content">
                    <p>{service.scope}</p>
                    <h3>{service.name}</h3>
                  </div>
                </div>
                <p className="service-description">{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="approach content-shell" id="enfoque" aria-labelledby="approach-title">
          <div>
            <p className="eyebrow">Nuestro enfoque</p>
            <h2 id="approach-title">Del diagnóstico<br /> <em>a la ejecución.</em></h2>
          </div>
          <div className="approach-steps">
            {process.map(({ name, description }) => (
              <details key={name} name="beff-enfoque">
                <summary>{name}<span className="disclosure-mark" aria-hidden="true" /></summary>
                <p>{description}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner shell">
          <Brand light />
          <p>Gestión de eventos, consultoría y proyectos turísticos.</p>
          <a href="#inicio">Volver al inicio</a>
        </div>
      </footer>
    </div>
  )
}
