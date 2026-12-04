import { useEffect, useRef } from 'react'

const areas = [
  {
    id: 'consultoria', title: 'Consultoría', image: 'consultoria', scope: 'Estrategia y operación',
    intro: 'Nuestros profesionales trabajan con su equipo para estructurar negocios, posicionar marcas y organizar la operación diaria.',
    items: [
      ['Estrategia comercial y marca', 'Diseñamos planes de negocio, revisamos canales de venta y definimos estrategias de entrada al mercado. Trabajamos la identidad corporativa, la comunicación digital y el posicionamiento de marcas.'],
      ['Alianzas y representación', 'Vinculamos empresas con proveedores y aliados comerciales. Promovemos y canalizamos ventas para marcas de consumo masivo, turismo y suministros.'],
      ['Compras y suministros', 'Gestionamos compras con proveedores nacionales y planes mensuales de abastecimiento en sede. Suministramos útiles de oficina, tintas, tóneres, accesorios de computación, material promocional y uniformes personalizados.'],
      ['Hospitalidad y gastronomía', 'Formamos a prestadores turísticos en atención al visitante y estándares de calidad. Asesoramos en diseño de menús, costos de alimentos y bebidas y servicio en mesas y barras.'],
    ],
  },
  {
    id: 'proyectos', title: 'Proyectos', image: 'turismo', scope: 'Destinos e inversión',
    intro: 'Contamos con arquitectos e ingenieros disponibles para trabajar con su equipo según el territorio y el alcance de cada proyecto.',
    items: [
      ['Destinos y rutas', 'Diseñamos, estructuramos y validamos técnicamente rutas turísticas de naturaleza, aventura y cultura.'],
      ['Inversión turística', 'Formulamos proyectos de inversión, planes de desarrollo turístico local y modelos de negocio sostenibles orientados a la captación de inversionistas.'],
      ['Cicloturismo y ecoturismo', 'Diseñamos programas y rutas de cicloturismo responsable, eventos ecológicos, carreras y jornadas de reforestación.'],
    ],
  },
  {
    id: 'eventos', title: 'Eventos', image: 'eventos', scope: 'Producción y hospitalidad',
    intro: 'Planificamos y producimos encuentros empresariales, institucionales y de público masivo, desde el concepto hasta la coordinación en sitio.',
    items: [
      ['Congresos y ruedas de negocios', 'Organizamos convenciones, foros de inversión y encuentros empresariales. Coordinamos montaje, protocolo y producción general.'],
      ['Ferias y activaciones', 'Producimos exposiciones de aventura, vitrinas turísticas, ferias comerciales y activaciones de marca. Integramos sonido, iluminación, pantallas, stands y diseño gráfico.'],
      ['Deporte y cultura', 'Diseñamos torneos, carreras, encuentros de cicloturismo y eventos gastronómicos que reúnen deporte, cultura y recreación.'],
      ['Catering y barras', 'Ofrecemos banquetes, pausas de café, almuerzos ejecutivos y canapés. Para eventos masivos coordinamos estaciones temáticas de comida y barras de bebidas alcohólicas y no alcohólicas.'],
    ],
  },
] as const

// El contenido siempre es visible. Los efectos se añaden al entrar en pantalla.
function useEditorialMotion() {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const site = root.current
    const hero = site?.querySelector<HTMLElement>('.hero')
    if (!site || !hero) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let observer: IntersectionObserver | undefined
    let frame = 0

    function draw() {
      frame = 0
      const y = Math.max(0, window.scrollY)
      const range = document.documentElement.scrollHeight - window.innerHeight
      site!.style.setProperty('--progress', String(range > 0 ? Math.min(1, y / range) : 0))
      hero!.style.setProperty('--drift', Math.min(72, y * 0.17) + 'px')
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    function stop() {
      observer?.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      site!.removeEventListener('toggle', schedule, true)
      cancelAnimationFrame(frame)
      frame = 0
      site!.style.removeProperty('--progress')
      hero!.style.removeProperty('--drift')
    }
    function configure() {
      stop()
      if (motion.matches) return
      if ('IntersectionObserver' in window) {
        observer = new IntersectionObserver(entries => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            entry.target.classList.add('arrived')
            observer?.unobserve(entry.target)
          }
        }, { threshold: 0.08 })
        site!.querySelectorAll('[data-reveal]').forEach(el => observer!.observe(el))
      }
      window.addEventListener('scroll', schedule, { passive: true })
      window.addEventListener('resize', schedule)
      site!.addEventListener('toggle', schedule, true)
      schedule()
    }
    configure()
    motion.addEventListener('change', configure)
    return () => {
      stop()
      motion.removeEventListener('change', configure)
    }
  }, [])
  return root
}

function Brand() {
  return <a className="brand" href="#inicio" aria-label="BEFF Business · Inicio">
    <img src="/media/beff-claro.webp" alt="" width="119" height="36" />
    <span>Business</span>
  </a>
}

function Arrow({ down = false }: { down?: boolean }) {
  return <span className={down ? 'arrow arrow-down' : 'arrow'} aria-hidden="true" />
}

export default function BeffLanding() {
  const root = useEditorialMotion()
  return <div className="site" id="inicio" ref={root}>
    <a className="skip" href="#contenido">Ir al contenido</a>
    <div className="progress" aria-hidden="true" />
    <header className="top wrap">
      <Brand />
      <nav aria-label="Principal">
        <a href="#servicios">Servicios</a>
        <a href="#nosotros">Organización</a>
      </nav>
    </header>
    <main id="contenido" tabIndex={-1}>
      <section className="hero" aria-labelledby="portada">
        <img className="hero-image" src="/media/costa-1536.webp"
          srcSet="/media/costa-960.webp 960w, /media/costa-1536.webp 1536w"
          sizes="100vw" alt="" fetchPriority="high" />
        <div className="hero-body wrap">
          <p className="kicker hero-kicker">Consultoría · Proyectos · Eventos</p>
          <h1 id="portada">Turismo y<br /><em>negocios.</em></h1>
          <p className="lede">Diseñamos destinos turísticos, asesoramos a empresas y producimos los encuentros que las reúnen.</p>
          <a className="cta" href="#servicios">Explorar servicios <Arrow down /></a>
        </div>
        <nav className="hero-index wrap" aria-label="Ir a un área de trabajo">
          {areas.map(area => <a key={area.id} href={'#' + area.id}>
            <span><small>{area.scope}</small>{area.title}</span><Arrow />
          </a>)}
        </nav>
      </section>

      <section className="gallery section wrap" id="servicios" aria-labelledby="areas-title">
        <h2 id="areas-title" data-reveal>Áreas de <em>trabajo.</em></h2>
        <div className="gallery-grid">
          {areas.map(area => <a className="cover" key={area.id} href={'#' + area.id} data-reveal>
            <img src={'/media/' + area.image + '.webp'} alt="" loading="lazy" decoding="async" width="600" height="660" />
            <div className="cover-copy"><small>{area.scope}</small><h3>{area.title} <Arrow /></h3></div>
          </a>)}
        </div>
      </section>

      <section className="organisation" id="nosotros" aria-labelledby="org-title">
        <div className="wrap section">
          <div className="org-head" data-reveal>
            <div><p className="kicker">Organización</p><h2 id="org-title">Quiénes <em>somos.</em></h2></div>
            <p>En BEFF Business reunimos asesoría comercial, desarrollo turístico y producción de eventos. Trabajamos con empresas, instituciones e inversionistas desde la formulación de un proyecto hasta la logística y el abastecimiento que sostienen su operación.</p>
          </div>
          <div className="purpose" id="enfoque">
            <article><h3>Misión</h3><p>Acompañar a quienes desarrollan destinos, negocios y eventos con planificación técnica, estrategia comercial y coordinación operativa.</p></article>
            <article><h3>Visión</h3><p>Ser un socio de referencia para la inversión turística y la hospitalidad, con proyectos sostenibles que fortalezcan la oferta local y la experiencia del visitante.</p></article>
          </div>
        </div>
      </section>

      {areas.map(area => <section className="chapter" key={area.id} id={area.id} aria-labelledby={area.id + '-title'}>
        <div className="chapter-layout wrap section">
          <div className="chapter-visual" id={area.id === 'proyectos' ? 'turismo' : undefined}>
            <img src={'/media/' + area.image + '.webp'} alt="" loading="lazy" decoding="async" width="600" height="660" />
          </div>
          <div className="chapter-copy">
            <p className="kicker">{area.scope}</p>
            <h2 id={area.id + '-title'}>{area.title}</h2>
            <p className="intro">{area.intro}</p>
            {area.items.map(([label, text]) => <details key={label}>
              <summary>{label}<span aria-hidden="true" /></summary>
              <p>{text}</p>
            </details>)}
          </div>
        </div>
      </section>)}
    </main>
    <footer><div className="wrap"><Brand /><a href="#inicio">Volver al inicio</a></div></footer>
  </div>
}
