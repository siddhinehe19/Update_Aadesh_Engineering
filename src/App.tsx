import { useEffect, useRef, useState, type FormEvent } from 'react'
import './App.css'

const company = {
  name: 'Aadesh Engineering',
  phone: '+91 98501 66387',
  phoneLink: '+919850166387',
  email: 'aadeshengineering@yahoo.com',
  address: 'Gat No. 78, Shivshankar Industrial Estate, Jyotibanagar, Talawade, Pune, Maharashtra',
  mapQuery: 'Aadesh Engineering, Gat No. 78, Shivshankar Industrial Estate, Jyotibanagar, Talawade, Pune',
}

const currentYear = new Date().getFullYear()

type Product = {
  name: string
  category: string
  image: string
  description: string
  detail: string
}

const products: Product[] = [
  {
    name: 'Gear Shaft',
    category: 'Shafts & Pins',
    image: 'splined-shaft.jpg',
    description: 'Machined shaft with gear teeth and stepped profiles.',
    detail: 'Dimensions, material and finish are confirmed from your drawing or sample.',
  },
  {
    name: 'Stepped Pin',
    category: 'Shafts & Pins',
    image: 'precision-pin.jpg',
    description: 'Precision turned pin with stepped shoulders.',
    detail: 'Dimensions, material and finish are confirmed from your drawing or sample.',
  },
  {
    name: 'Flanged Bush',
    category: 'Bushes & Spacers',
    image: 'flanged-sleeve.jpg',
    description: 'Flanged cylindrical bush with an internal bore.',
    detail: 'Dimensions, material and finish are confirmed from your drawing or sample.',
  },
  {
    name: 'Stepped Component',
    category: 'Shafts & Pins',
    image: 'stepped-shaft.jpg',
    description: 'Machined component with stepped cylindrical profiles.',
    detail: 'Dimensions, material and finish are confirmed from your drawing or sample.',
  },
  {
    name: 'Flanged Threaded Part',
    category: 'Bushes & Spacers',
    image: 'threaded-bush.jpg',
    description: 'Flanged part with threaded sections.',
    detail: 'Dimensions, material and finish are confirmed from your drawing or sample.',
  },
  {
    name: 'Multi-Hole Disc',
    category: 'Machined Parts',
    image: 'machined-pulley.jpg',
    description: 'Circular machined disc with multiple openings.',
    detail: 'Dimensions, material and finish are confirmed from your drawing or sample.',
  },
  {
    name: 'Cylindrical Bush',
    category: 'Bushes & Spacers',
    image: 'shoulder-spacer.jpg',
    description: 'Machined cylindrical bush with an internal recess.',
    detail: 'Dimensions, material and finish are confirmed from your drawing or sample.',
  },
  {
    name: 'Tapered Sleeve',
    category: 'Bushes & Spacers',
    image: 'turned-spacer.jpg',
    description: 'Tapered machined sleeve.',
    detail: 'Dimensions, material and finish are confirmed from your drawing or sample.',
  },
  {
    name: 'Shouldered Shaft',
    category: 'Shafts & Pins',
    image: 'short-pin.jpg',
    description: 'Shouldered shaft with threaded and stepped sections.',
    detail: 'Dimensions, material and finish are confirmed from your drawing or sample.',
  },
  {
    name: 'Recessed Sleeve',
    category: 'Bushes & Spacers',
    image: 'turned-bush.jpg',
    description: 'Sleeve component with a stepped recessed bore.',
    detail: 'Dimensions, material and finish are confirmed from your drawing or sample.',
  },
  {
    name: 'Flanged Sleeved Shaft',
    category: 'Shafts & Pins',
    image: 'long-stepped-shaft.jpg',
    description: 'Sleeved shaft with a flanged end and stepped profile.',
    detail: 'Dimensions, material and finish are confirmed from your drawing or sample.',
  },
  {
    name: 'Machined Spindle',
    category: 'Shafts & Pins',
    image: 'flanged-spindle.jpg',
    description: 'Machined spindle with broad and narrow cylindrical sections.',
    detail: 'Dimensions, material and finish are confirmed from your drawing or sample.',
  },
  {
    name: 'Flanged Shaft',
    category: 'Shafts & Pins',
    image: 'flanged-pin.jpg',
    description: 'Flanged shaft with a stepped turned profile.',
    detail: 'Dimensions, material and finish are confirmed from your drawing or sample.',
  },
]
const productsPerSlide = 3
const productSlideCount = products.length

const awards = [
  {
    id: 'disha-winner-2018',
    title: 'DISHA Supplier Kaizen Competition',
    year: '2018',
    subtitle: 'Winner',
    image: '/images/company/award-disha-kaizen-winner-2018.png',
    imageClass: 'award-photo award-photo-trophy',
  },
  {
    id: 'disha-trophy-runner-up-2018',
    title: 'DISHA Supplier Kaizen Competition',
    year: '2018',
    subtitle: '1st Runner Up',
    image: '/images/company/award-disha-kaizen-runner-up-2018.png',
    imageClass: 'award-photo award-photo-trophy',
  },
  {
    id: 'disha-certificate-runner-up-2018',
    title: 'DISHA Supplier Kaizen Competition',
    year: '2018',
    subtitle: '1st Runner Up',
    image: '/images/company/award-disha-kaizen-runner-up-certificate-2018.png',
    imageClass: 'award-photo award-photo-certificate',
  },
  {
    id: 'disha-best-initiative-2016',
    title: 'Best Initiative in DISHA',
    year: '2016',
    subtitle: 'Supplier recognition',
    image: '/images/company/award-disha-best-initiative-certificate-2016.png',
    imageClass: 'award-photo award-photo-certificate',
  },
  {
    id: 'advik-supplier-excellence-2018',
    title: 'Supplier Excellence Recognition',
    year: '2018',
    subtitle: 'Advik Hitech',
    image: '/images/company/supplier-excellence-recognition.png',
    imageClass: 'award-photo award-photo-certificate',
  },
]

const inspectionFacilities = [
  { name: 'Digital Height Gauge', image: 'image38.jpeg' },
  { name: 'Surface Roughness Tester', image: 'image39.jpeg' },
  { name: 'Hardness Tester', image: 'image40.png' },
  { name: 'Profile Projector', image: 'image41.jpeg' },
]

const machines = [
  { name: 'CNC machine — Jobber', image: 'machine-cnc-jobber.jpeg' },
  { name: 'CNC machine — LMV', image: 'machine-cnc-lmv.jpeg' },
  { name: 'Milling machine', image: 'machine-milling-samson.jpeg', maker: 'Samson', rotateImage: true },
  { name: 'Traub machine', image: 'machine-traub-pmt.jpeg', maker: 'PMT' },
]

const customerLogos = [
  { name: 'LUMAX', image: 'image15.jpeg' },
  { name: 'OKAY INDUSTRIES', image: 'image19.png' },
  { name: 'GKR', image: 'image17.png' },
  { name: 'ADVIK HI-TECH PVT. LTD.', image: 'image20.png' },
  { name: 'POONA FORGE PVT. LTD.', image: 'image18.jpeg' },
  { name: 'LAMBIKA', image: 'image21.png' },
  { name: 'HONEYWELL', image: 'image16.png' },
  { name: 'STEHENBERG TECHNOLOGIES PVT. LTD.', image: 'partner-stehenberg.png' },
  { name: 'MATCH-WELL DIECASTERS', image: 'image22.png' },
]

const orderSteps = [
  { title: 'Share your drawing', description: 'Send a technical drawing, sample part or clear reference to get started.' },
  { title: 'Tell us the details', description: 'Include the material, quantity, tolerances and delivery date.' },
  { title: 'Review the proposal', description: 'We confirm the requirements and share a quotation.' },
  { title: 'Move to production', description: 'After approval, we plan the order and start work.' },
]

const imagePath = (image: string) => `/images/company/${image}`
const productImagePath = (image: string) => `/images/products/${image}`

type CustomerLocation = {
  name: string
  latitude: number
  longitude: number
  offsetX: number
  offsetY: number
}

const customerLocations: CustomerLocation[] = [
  { name: 'GKR', latitude: 18.75, longitude: 73.95, offsetX: -34, offsetY: -34 },
  { name: 'ADVIK HI-TECH', latitude: 18.76, longitude: 73.86, offsetX: 0, offsetY: -50 },
  { name: 'POONA FORGE', latitude: 18.62, longitude: 73.85, offsetX: 38, offsetY: -25 },
  { name: 'HONEYWELL', latitude: 18.50, longitude: 73.93, offsetX: 43, offsetY: 18 },
  { name: 'STEHENBERG TECHNOLOGIES', latitude: 18.45, longitude: 73.83, offsetX: -20, offsetY: 40 },
  { name: 'OKAY INDUSTRIES', latitude: 19.12, longitude: 72.87, offsetX: -45, offsetY: -38 },
  { name: 'MATCH-WELL DIECASTERS', latitude: 19.12, longitude: 73.03, offsetX: 38, offsetY: 38 },
  { name: 'LAMBIKA', latitude: 19.9975, longitude: 73.7898, offsetX: -50, offsetY: -48 },
  { name: 'LUMAX', latitude: 28.61, longitude: 77.09, offsetX: 0, offsetY: 0 },
]

function getCustomerMapPoint(longitude: number, latitude: number) {
  return { x: 30 + (longitude - 67.5) * 22, y: 15 + (37.5 - latitude) * 20 }
}

function CustomerFootprintMap() {
  const origin = getCustomerMapPoint(73.77, 18.69)

  function getMarkerPoint(location: CustomerLocation) {
    const point = getCustomerMapPoint(location.longitude, location.latitude)
    return { x: point.x + location.offsetX, y: point.y + location.offsetY }
  }

  return (
    <div className="customer-map-canvas">
      <svg
        viewBox="0 0 760 700"
        role="img"
        aria-label="India map with one route for each customer headquarters and Aadesh Engineering in Pune"
      >
        <image
          href="/images/maps/india-states.svg"
          x="0"
          y="0"
          width="760"
          height="700"
          preserveAspectRatio="xMidYMid meet"
        />
        <g className="customer-map-routes" aria-hidden="true">
          {customerLocations.map((location, index) => {
            const destination = getMarkerPoint(location)
            const controlX = (origin.x + destination.x) / 2
            const controlY = Math.min(origin.y, destination.y) - Math.max(22, Math.abs(origin.x - destination.x) * 0.2)
            return (
              <path
                key={location.name}
                d={`M ${origin.x} ${origin.y} Q ${controlX} ${controlY} ${destination.x} ${destination.y}`}
                style={{ animationDelay: `${index * 0.2}s` }}
              />
            )
          })}
        </g>
        <g className="customer-map-leaders" aria-hidden="true">
          {customerLocations.map((location) => {
            const actual = getCustomerMapPoint(location.longitude, location.latitude)
            const marker = getMarkerPoint(location)
            if (actual.x === marker.x && actual.y === marker.y) return null
            return <path key={location.name} d={`M ${actual.x} ${actual.y} L ${marker.x} ${marker.y}`} />
          })}
        </g>
        <g className="customer-map-origin" transform={`translate(${origin.x} ${origin.y})`}>
          <circle className="customer-map-origin-pulse" r="10" />
          <circle className="customer-map-origin-dot" r="7" />
        </g>
        {customerLocations.map((location) => {
          const point = getMarkerPoint(location)
          return (
            <g
              key={location.name}
              className="customer-map-marker"
              transform={`translate(${point.x} ${point.y})`}
            >
              <circle className="customer-map-marker-dot" r="6" />
            </g>
          )
        })}
      </svg>
    </div>
  )
}

function AnimatedNumber({ value }: { value: number }) {
  const [count, setCount] = useState(0)
  const numberRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const element = numberRef.current
    if (!element) return
    let frame = 0
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      frame = requestAnimationFrame(() => setCount(value))
      return () => cancelAnimationFrame(frame)
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const duration = 1400

      function update(now: number) {
        const progress = Math.min((now - start) / duration, 1)
        const easedProgress = 1 - (1 - progress) ** 3
        setCount(Math.round(value * easedProgress))
        if (progress < 1) frame = requestAnimationFrame(update)
      }

      frame = requestAnimationFrame(update)
    }, { threshold: 0.3 })

    observer.observe(element)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value])

  return <span ref={numberRef}>{count.toLocaleString('en-IN')}</span>
}

function ArrowUpRight({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ArrowRight({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function SectionTitleBanner({
  eyebrow,
  title,
  description,
  tone = 'light',
}: {
  eyebrow: string
  title: string
  description: string
  tone?: 'light' | 'dark'
}) {
  return (
    <div className={`section-title-banner section-title-banner-${tone}`}>
      <div className={`eyebrow${tone === 'dark' ? ' light-eyebrow' : ''}`}><span className="eyebrow-line" /> {eyebrow}</div>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  )
}

function OrderStepIcon({ step }: { step: number }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      {step === 1 && <><path d="M9 4.5h9l6 6v17H9z" /><path d="M18 4.5v6h6M13 16h7M13 20h7M13 24h4" /></>}
      {step === 2 && <><path d="M5 9h22M5 16h22M5 23h22" /><circle cx="12" cy="9" r="2.5" /><circle cx="21" cy="16" r="2.5" /><circle cx="14" cy="23" r="2.5" /></>}
      {step === 3 && <><path d="M9 4.5h9l6 6v17H9z" /><path d="M18 4.5v6h6M12.5 19l2.5 2.5 5-5" /></>}
      {step === 4 && <><path d="M4 27V14l8-4v5l7-4v5l8-4v15z" /><path d="M19 12V5h5v4M8 20h3v3H8zM17 20h3v3h-3z" /></>}
    </svg>
  )
}

function OrderComponentArtwork() {
  return (
    <svg className="order-artwork" viewBox="0 0 700 260" role="img" aria-labelledby="order-artwork-title">
      <title id="order-artwork-title">Illustration of precision-machined components over engineering drawing lines</title>
      <defs>
        <pattern id="drawing-dots" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="#8d9879" opacity=".24" />
        </pattern>
        <linearGradient id="shaft-metal" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#f7f8f4" />
          <stop offset=".18" stopColor="#8d9490" />
          <stop offset=".38" stopColor="#f4f4ed" />
          <stop offset=".62" stopColor="#737b79" />
          <stop offset=".82" stopColor="#d9dcd5" />
          <stop offset="1" stopColor="#59615e" />
        </linearGradient>
        <linearGradient id="dark-metal" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#f0f2ed" />
          <stop offset=".35" stopColor="#747d79" />
          <stop offset=".55" stopColor="#d9dcd6" />
          <stop offset="1" stopColor="#515a57" />
        </linearGradient>
        <linearGradient id="face-metal" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#e6e9e3" />
          <stop offset=".5" stopColor="#8a918c" />
          <stop offset="1" stopColor="#f3f4ef" />
        </linearGradient>
        <filter id="component-shadow" x="-20%" y="-30%" width="150%" height="180%">
          <feDropShadow dx="2" dy="8" stdDeviation="6" floodColor="#303831" floodOpacity=".22" />
        </filter>
      </defs>
      <rect width="700" height="260" fill="url(#drawing-dots)" />
      <g fill="none" stroke="#929c80" strokeWidth="1" opacity=".28">
        <path d="M30 210 290 28h355M76 232 350 40M95 48h240M105 42v80M310 35v65M540 40v75" />
        <path d="m95 45 8 4-8 4m242-7-8 4 8 4M104 110l-4-8m4 8 4-8M310 66l-4 8m4-8 4 8" />
        <circle cx="260" cy="64" r="30" strokeDasharray="3 4" />
      </g>
      <g fill="#85946c" opacity=".55">
        <rect x="38" y="35" width="8" height="8" />
        <rect x="643" y="70" width="17" height="17" />
        <rect x="667" y="96" width="8" height="8" />
      </g>
      <g filter="url(#component-shadow)" stroke="#59615d" strokeLinejoin="round">
        <g transform="rotate(-16 280 136)">
          <path d="M82 112h295a13 13 0 0 1 13 13v20a13 13 0 0 1-13 13H82z" fill="url(#shaft-metal)" strokeWidth="1.5" />
          <ellipse cx="82" cy="136" rx="13" ry="24" fill="url(#dark-metal)" strokeWidth="1.5" />
          <ellipse cx="82" cy="136" rx="6" ry="15" fill="#303835" stroke="#e0e3dc" strokeWidth="2" />
          <path d="M48 124h34v24H48a9 9 0 0 1-9-9v-6a9 9 0 0 1 9-9Z" fill="url(#dark-metal)" strokeWidth="1.5" />
          <path d="M135 113v46m8-46v46m135-46v46m9-46v46m54-46v46" fill="none" stroke="#58605d" strokeWidth="2" opacity=".72" />
          <path d="M157 120h93v10h-93z" fill="#525b57" stroke="#d9dcd5" strokeWidth="1.5" />
          <path d="M157 122h90" stroke="#f0f1eb" strokeWidth="1" opacity=".8" />
          <ellipse cx="365" cy="136" rx="12" ry="24" fill="url(#face-metal)" strokeWidth="1.5" />
        </g>
        <g>
          <path d="m423 83 39-24 48 15-38 25z" fill="#eef0e9" />
          <path d="m423 83 49 16v60l-49-18z" fill="url(#dark-metal)" />
          <path d="m472 99 38-25v58l-38 27z" fill="url(#shaft-metal)" />
          <ellipse cx="472" cy="84" rx="18" ry="10" fill="#303835" stroke="#d9dcd6" strokeWidth="5" />
          <ellipse cx="472" cy="84" rx="8" ry="4" fill="#8b938d" stroke="none" />
          <circle cx="435" cy="110" r="5" fill="#39413d" stroke="#e8eae5" strokeWidth="2" />
          <circle cx="486" cy="110" r="5" fill="#39413d" stroke="#e8eae5" strokeWidth="2" />
        </g>
        <g>
          <path d="m398 190 27-16 40 13-28 18z" fill="#f0f2ec" />
          <path d="m398 190 39 15v30l-39-14z" fill="url(#dark-metal)" />
          <path d="m437 205 28-18v28l-28 20z" fill="url(#shaft-metal)" />
          <ellipse cx="418" cy="197" rx="19" ry="11" fill="url(#face-metal)" />
          <ellipse cx="418" cy="197" rx="9" ry="5" fill="#343b38" stroke="#f2f3ed" strokeWidth="2" />
        </g>
        <g>
          <path d="m578 144 11-7 10 4 5-11 12 1 4 11 11 3 1 12 10 7-4 11 6 10-8 9 1 12-12 3-5 10-12-3-9 8-10-7-11 4-7-10-12-1-2-12-10-6 4-12-6-10 8-9-1-12 11-4z" fill="url(#dark-metal)" />
          <ellipse cx="607" cy="181" rx="35" ry="27" fill="url(#face-metal)" />
          <ellipse cx="607" cy="181" rx="20" ry="15" fill="#4c5551" stroke="#e7eae3" strokeWidth="3" />
          <ellipse cx="607" cy="181" rx="10" ry="7" fill="#262e2a" stroke="#c4c9c0" strokeWidth="2" />
          <path d="M579 178c13-15 42-19 57-5" fill="none" stroke="#fff" strokeWidth="2" opacity=".65" />
        </g>
      </g>
    </svg>
  )
}

function WhatsAppMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20 11.7a8 8 0 0 1-11.8 7l-4.2 1.1 1.1-4.1A8 8 0 1 1 20 11.7Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M9 8.3c.3-.6.6-.6.9-.6h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4-.1.6.5.9 1.3 1.7 2.2 2.2.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5 0 .4-.2 1-.6 1.3-.4.4-1.1.6-1.7.5-1-.2-2.1-.7-3.2-1.5-1.7-1.2-2.8-2.8-3.1-3.9-.3-.9 0-1.7.7-2.2Z" fill="currentColor" />
    </svg>
  )
}

function ProductImage({ product, className = '' }: { product: Product; className?: string }) {
  return (
    <img
      className={className}
      src={productImagePath(product.image)}
      alt={`${product.name}, machined component by Aadesh Engineering`}
      loading="lazy"
    />
  )
}

function HomePage({
  menuOpen,
  setMenuOpen,
  selectedProduct,
  setSelectedProduct,
  formProduct,
  setFormProduct,
  submitted,
  setSubmitted,
  setShowEnquiry,
}: {
  menuOpen: boolean
  setMenuOpen: React.Dispatch<React.SetStateAction<boolean>>
  selectedProduct: Product | null
  setSelectedProduct: React.Dispatch<React.SetStateAction<Product | null>>
  formProduct: string
  setFormProduct: React.Dispatch<React.SetStateAction<string>>
  submitted: boolean
  setSubmitted: React.Dispatch<React.SetStateAction<boolean>>
  setShowEnquiry: React.Dispatch<React.SetStateAction<boolean>>
}) {
  const [productSlide, setProductSlide] = useState(0)
  const [isProductCarouselHovered, setIsProductCarouselHovered] = useState(false)
  const [isProductCarouselFocused, setIsProductCarouselFocused] = useState(false)
  const [productSlideDirection, setProductSlideDirection] = useState<'forward' | 'backward'>('forward')
  const [showCertificate, setShowCertificate] = useState(false)
  const productTouchStart = useRef<{ x: number; y: number } | null>(null)
  const suppressProductClickUntil = useRef(0)
  const isProductCarouselPaused = isProductCarouselHovered || isProductCarouselFocused
  const slideProducts = Array.from({ length: productsPerSlide }, (_, index) => (
    products[(productSlide + index) % products.length]
  ))

  function changeProductSlide(direction: -1 | 1) {
    setProductSlideDirection(direction === 1 ? 'forward' : 'backward')
    setProductSlide((current) => (
      (current + direction + productSlideCount) % productSlideCount
    ))
  }

  function startProductSwipe(event: React.TouchEvent<HTMLDivElement>) {
    const touch = event.touches.item(0)
    if (touch) productTouchStart.current = { x: touch.clientX, y: touch.clientY }
  }

  function finishProductSwipe(event: React.TouchEvent<HTMLDivElement>) {
    const start = productTouchStart.current
    const touch = event.changedTouches.item(0)
    productTouchStart.current = null
    if (!start || !touch) return

    const deltaX = touch.clientX - start.x
    const deltaY = touch.clientY - start.y
    if (Math.abs(deltaX) < 45 || Math.abs(deltaX) <= Math.abs(deltaY)) return

    suppressProductClickUntil.current = Date.now() + 500
    changeProductSlide(deltaX < 0 ? 1 : -1)
  }

  function suppressClickAfterProductSwipe(event: React.MouseEvent<HTMLDivElement>) {
    if (
      Date.now() < suppressProductClickUntil.current
      && event.target instanceof Element
      && event.target.closest('.product-card')
    ) {
      event.preventDefault()
      event.stopPropagation()
      suppressProductClickUntil.current = 0
    }
  }

  useEffect(() => {
    if (isProductCarouselPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => {
      setProductSlideDirection('forward')
      setProductSlide((current) => (current + 1) % productSlideCount)
    }, 5000)
    return () => window.clearInterval(timer)
  }, [isProductCarouselPaused])

  useEffect(() => {
    if (!selectedProduct && !showCertificate) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProduct(null)
        setShowCertificate(false)
      }
    }
    document.addEventListener('keydown', closeOnEscape)
    document.body.classList.add('modal-open')
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.body.classList.remove('modal-open')
    }
  }, [selectedProduct, setSelectedProduct, showCertificate])

  function startEnquiry(productName = '') {
    setFormProduct(productName)
    setSubmitted(false)
    setSelectedProduct(null)
    setShowEnquiry(true)
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  function sendEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const quantity = String(formData.get('quantity') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()
    const part = formProduct.trim() || 'Custom part'
    const text = [
      'Hello, I would like to enquire about an order for auto machine child parts.',
      `Name: ${name}`,
      `Part / Product: ${part}`,
      `Quantity Required: ${quantity}`,
      `Message: ${message}`,
    ].join('\n')

    window.open(`https://wa.me/${company.phoneLink.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
    setSubmitted(true)
  }

  const quickEnquiry = (productName: string) => {
    const text = [
      'Hello, I would like to enquire about an order for auto machine child parts.',
      'Name: ',
      `Part / Product: ${productName}`,
      'Quantity Required: ',
      'Message: ',
    ].join('\n')
    return `https://wa.me/${company.phoneLink.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`
  }

  const closeMenu = () => setMenuOpen(false)

  const navigateToSection = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault()
    setMenuOpen(false)
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const target = document.getElementById(id)
        if (!target) return
        const headerOffset = window.matchMedia('(max-width: 760px)').matches ? 67 : 78
        const top = target.getBoundingClientRect().top + window.scrollY - headerOffset
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
        window.history.replaceState(null, '', `#${id}`)
      })
    })
  }

  return (
    <>
      <div className="topline">
        <div className="container topline-inner">
          <span><span className="status-dot" /> ISO 9001:2015 certified · Established 2007</span>
          <a href={`mailto:${company.email}`}>{company.email}<ArrowUpRight size={13} /></a>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#/" aria-label="Aadesh Engineering home" onClick={closeMenu}>
            <span className="brand-mark"><img src={imagePath('image2.jpeg')} alt="Aadesh Engineering logo" /></span>
            <span className="brand-copy">
              <strong>AADESH</strong>
              <small>ENGINEERING</small>
            </span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span /><span />
          </button>
          <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
            <a href="#about" onClick={(event) => navigateToSection(event, 'about')}>About</a>
            <a href="#capabilities" onClick={(event) => navigateToSection(event, 'capabilities')}>Capabilities</a>
            <a href="#components" onClick={(event) => navigateToSection(event, 'components')}>Components</a>
            <a href="#quality" onClick={(event) => navigateToSection(event, 'quality')}>Quality</a>
            <a href="#contact" onClick={(event) => navigateToSection(event, 'contact')}>Contact</a>
            <a className="nav-cta" href="#contact" onClick={(event) => navigateToSection(event, 'contact')}>Talk to our team <ArrowUpRight size={14} /></a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grain" aria-hidden="true" />
          <div className="hero-image-wrap" aria-hidden="true">
            <video
              src="/videos/hero.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
          </div>
          <div className="container hero-content">
            <div className="eyebrow light-eyebrow"><span className="eyebrow-line" /> ISO 9001:2015 CERTIFIED · PUNE</div>
            <h1>Precision-Machined<br /><em>Auto Components</em></h1>
            <p className="hero-intro">Shafts, gears and other automotive parts, made to order in Pune.</p>
            <div className="hero-actions">
              <a className="button button-accent" href="#components" onClick={(event) => navigateToSection(event, 'components')}>Explore components <ArrowRight /></a>
              <a className="text-link light-link" href="#about" onClick={(event) => navigateToSection(event, 'about')}>Get to know us <ArrowUpRight /></a>
            </div>
          </div>
          <div className="hero-bottom container">
            <span>PRECISION MACHINING · TALAWADE, PUNE</span>
            <a href="#about" aria-label="Scroll to learn about Aadesh Engineering"><span>SCROLL TO EXPLORE</span><i /></a>
          </div>
        </section>

        <section className="trust-strip" aria-label="Company highlights">
          <div className="container trust-grid">
            <div className="trust-intro">
              <span>Aadesh Engineering</span>
              <strong>Precision at a glance</strong>
            </div>
            <div className="trust-stat"><strong><AnimatedNumber value={2007} /></strong><span>Established</span></div>
            <div className="trust-stat"><strong><AnimatedNumber value={9200} /></strong><span>Sq. Ft. facility</span></div>
            <div className="trust-stat"><strong><AnimatedNumber value={103} /></strong><span>Employees</span></div>
            <div className="trust-stat trust-stat-cert"><strong>ISO 9001</strong><span>Certified · 2015</span></div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="container">
            <SectionTitleBanner
              eyebrow="ABOUT AADESH"
              title="Who we are"
              description="A trusted precision-machining partner for the automotive sector since 2007."
            />
          </div>
          <div className="container about-grid">
            <div className="about-media">
              <div className="about-photo-frame">
                <img src={imagePath('image1.jpeg')} alt="Aadesh Engineering's machining facility in Talawade, Pune" loading="lazy" />
              </div>
              <div className="experience-stamp"><strong>2007</strong><span>ESTABLISHED<br />TALAWADE, PUNE</span></div>
            </div>
            <div className="about-copy">
              <p>
                Aadesh Engineering makes small, precise metal parts for cars and bikes. We have done this since 2007 from our plant in Talawade, Pune. We have been the trusted manufacturing partner for the automotive sector, engineering high-tolerance critical parts—such as chain tensioner nuts, oil pump shafts, gears, decomp rollers, and spacers—that keep the world moving reliably.
              </p>
              <a className="text-link" href="#capabilities">Discover our capabilities <ArrowRight /></a>
            </div>
          </div>
        </section>

        <section className="capabilities-section" id="capabilities">
          <div className="container">
            <SectionTitleBanner
              eyebrow="MACHINES & CAPABILITIES"
              title="Our Manufacturing Capabilities"
              description="CNC, Traub, milling, grinding and inspection for automotive parts."
              tone="dark"
            />
            <div className="machine-grid">
              {machines.map((machine) => (
                <article className="machine-card" key={machine.name}>
                  <div className="machine-photo">
                    <img
                      className={machine.rotateImage ? 'machine-photo-rotated' : undefined}
                      src={imagePath(machine.image)}
                      alt={`${machine.name} at Aadesh Engineering`}
                      loading="lazy"
                    />
                  </div>
                  <div className="machine-copy">
                    <h3>{machine.name}</h3>
                    {machine.maker && <p className="machine-maker">Maker: {machine.maker}</p>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section products-section" id="components">
          <div
            className="container products-carousel-layout"
            onMouseEnter={() => setIsProductCarouselHovered(true)}
            onMouseLeave={() => setIsProductCarouselHovered(false)}
            onFocusCapture={() => setIsProductCarouselFocused(true)}
            onBlurCapture={(event) => {
              if (!(event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget))) {
                setIsProductCarouselFocused(false)
              }
            }}
          >
            <div className="products-intro">
              <div className="eyebrow"><span className="eyebrow-line" /> OUR PRODUCTS</div>
              <h2>Machined Components</h2>
              <p>Shafts, bushes and turned parts made to your drawing.</p>
              <a className="text-link" href="#contact">Request a quote <ArrowRight /></a>
            </div>
            <div
              className="product-carousel"
              onTouchStart={startProductSwipe}
              onTouchEnd={finishProductSwipe}
              onTouchCancel={() => { productTouchStart.current = null }}
              onClickCapture={suppressClickAfterProductSwipe}
            >
              <button
                type="button"
                className="product-slider-arrow is-previous"
                onClick={() => changeProductSlide(-1)}
                aria-label="Show previous products"
              >
                <ArrowRight size={17} />
              </button>
              <div className="product-slider-stage" role="region" aria-roledescription="carousel" aria-label="Machined component products" aria-live="off">
                <div
                  className={`product-slide slide-${productSlideDirection}`}
                  key={productSlide}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`Slide ${productSlide + 1} of ${productSlideCount}`}
                >
                  {slideProducts.map((product) => (
                    <article className="product-card" key={product.name}>
                      <button className="product-visual" type="button" onClick={() => setSelectedProduct(product)} aria-label={`View details for ${product.name}`}>
                        <ProductImage product={product} />
                        <span className="product-view">VIEW PART <ArrowUpRight size={13} /></span>
                      </button>
                      <div className="product-info">
                        <div><span className="product-category">{product.category}</span><h3>{product.name}</h3></div>
                        <button type="button" className="product-arrow" onClick={() => setSelectedProduct(product)} aria-label={`View ${product.name}`}><ArrowUpRight /></button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
              <button
                type="button"
                className="product-slider-arrow"
                onClick={() => changeProductSlide(1)}
                aria-label="Show next products"
              >
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </section>

        <section className="customers-section">
          <div className="container">
            <SectionTitleBanner
              eyebrow="OUR PARTNERS"
              title="Our Customers"
              description="One route per company, from Pune to its headquarters."
              tone="dark"
            />
            <div className="customer-map-panel">
              <div className="customer-map-heading">
                <div>
                  <span className="customer-map-eyebrow">CUSTOMER HEADQUARTERS</span>
                  <strong>India</strong>
                </div>
              </div>
              <div className="customer-map-layout">
                <div className="customer-map-visual">
                  <CustomerFootprintMap />
                  <div className="customer-map-key">
                    <span><i className="customer-map-key-origin" /> Aadesh Engineering</span>
                    <span><i className="customer-map-key-customer" /> Customer headquarters</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="customer-logo-wall" aria-label="Customer trust and brand partners">
              <div className="customer-logo-track">
                <div className="customer-logo-set">
                  {customerLogos.map((logo) => (
                    <div key={logo.name} className="customer-logo">
                      <img src={imagePath(logo.image)} alt={`${logo.name} logo`} loading="lazy" />
                    </div>
                  ))}
                </div>
                <div className="customer-logo-set" aria-hidden="true">
                  {customerLogos.map((logo) => (
                    <div key={`loop-${logo.name}`} className="customer-logo">
                      <img src={imagePath(logo.image)} alt="" loading="lazy" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="quality-section" id="quality">
          <div className="container">
            <SectionTitleBanner
              eyebrow="QUALITY"
              title="Quality & ISO Certification"
              description="ISO 9001:2015 certified. IATF 16949 certification is in process."
            />
          </div>
          <div className="container quality-grid">
            <div className="quality-certificate-panel">
              <div className="quality-certificate-heading">
                <span>CERTIFIED QUALITY SYSTEM</span>
                <strong>ISO 9001:2015</strong>
              </div>
              <div className="quality-certificate-preview">
                <img
                  src={imagePath('iso-certificate-preview.png')}
                  alt="Aadesh Engineering ISO 9001:2015 certificate"
                  loading="lazy"
                />
                <button
                  className="quality-certificate-open"
                  type="button"
                  aria-label="Open the certificate in a larger view"
                  onClick={() => setShowCertificate(true)}
                />
              </div>
            </div>
            <div className="quality-visual">
              <div className="quality-tools-heading">
                <h3>Inspection Equipment</h3>
              </div>
              <div className="quality-facility-grid">
                {inspectionFacilities.map((facility) => (
                  <figure className="quality-facility" key={facility.name}>
                    <div className="quality-facility-photo">
                      <img src={imagePath(facility.image)} alt={facility.name} loading="lazy" />
                    </div>
                    <figcaption>
                      <strong>{facility.name}</strong>
                    </figcaption>
                  </figure>
                ))}
              </div>
              <p className="quality-tools-description">In-house tools for checking parts against customer drawings.</p>
            </div>
          </div>
        </section>

        <section className="awards-section">
          <div className="container">
            <SectionTitleBanner
              eyebrow="ACHIEVEMENTS"
              title="Awards & Recognition"
              description="Recognized for quality and supplier improvement."
              tone="dark"
            />
            <div className="awards-grid">
              {awards.map((award) => (
                <article
                  key={award.id}
                  className="award-card award-card-with-photo"
                >
                  {award.image ? (
                    <>
                      <img
                        className={award.imageClass}
                        src={award.image}
                        alt={`Aadesh Engineering's ${award.title}, award plaque and trophy`}
                        loading="lazy"
                      />
                      <div className="award-caption">
                        <h3>{award.title}</h3>
                        <span className="award-caption-meta">
                          <strong>{award.subtitle}</strong>
                          <small>{award.year}</small>
                        </span>
                      </div>
                    </>
                  ) : (
                    <>
                      <span className="award-year">{award.year}</span>
                      <h3>{award.title}</h3>
                      <small>{award.subtitle}</small>
                    </>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="order-section" id="order">
          <div className="container">
            <div className="order-top">
              <div className="order-heading">
                <div className="eyebrow"><span className="eyebrow-line" /> HOW WE WORK</div>
                <h2>How to Order</h2>
                <p>Four simple steps from drawing to production.</p>
              </div>
              <div className="order-visual" aria-label="Examples of precision-machined components">
                <OrderComponentArtwork />
              </div>
            </div>
            <div className="order-steps">
              {orderSteps.map((item, index) => (
                <article key={item.title}>
                  <div className="order-step-top"><span>{String(index + 1).padStart(2, '0')}</span><div className="order-step-icon"><OrderStepIcon step={index + 1} /></div></div>
                  <div><h3>{item.title}</h3><p>{item.description}</p></div>
                  <div className="order-step-bottom"><span>STEP {String(index + 1).padStart(2, '0')}</span><span className="order-step-arrow"><ArrowRight size={15} /></span></div>
                </article>
              ))}
            </div>
            <div className="order-footnote">
              <span className="order-footnote-label">GOOD TO KNOW</span>
              <p>Every part is made to order. We confirm the price, specification and delivery date after checking your enquiry.</p>
              <a className="button button-accent order-enquire" href={quickEnquiry('Custom part')} target="_blank" rel="noreferrer"><WhatsAppMark /> ENQUIRE NOW <ArrowRight /></a>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container">
            <SectionTitleBanner
              eyebrow="LET’S TALK PARTS"
              title="Request a Quote"
              description="Send your drawing, specifications and required quantity."
              tone="dark"
            />
          </div>
          <div className="container contact-grid">
            <div className="contact-copy">
              <div className="contact-details">
                <a href={`tel:${company.phoneLink}`}><span>CALL OUR TEAM</span><strong>{company.phone}</strong><ArrowUpRight /></a>
                <a href={`mailto:${company.email}`}><span>EMAIL US</span><strong>{company.email}</strong><ArrowUpRight /></a>
                <div className="contact-address"><span>VISIT OUR FACILITY</span><strong>{company.address}</strong><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.mapQuery)}`} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={13} /></a></div>
              </div>
              <div className="contact-map">
                <div><span>FIND US</span><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.mapQuery)}`} target="_blank" rel="noreferrer">Open in Google Maps <ArrowUpRight size={13} /></a></div>
                <iframe
                  title="Map to Aadesh Engineering in Talawade, Pune"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
            <div className="enquiry-panel">
              <div className="form-heading"><h3>Tell us about your part.</h3><p>We’ll prepare your details in WhatsApp. This website does not save them.</p></div>
              <form onSubmit={sendEnquiry}>
                <label htmlFor="name">Your name</label>
                <input id="name" name="name" type="text" autoComplete="name" placeholder="e.g. Rahul Sharma" required />
                <div className="form-row">
                  <div><label htmlFor="part">Part / product</label><input id="part" name="part" type="text" value={formProduct} onChange={(event) => setFormProduct(event.target.value)} placeholder="Select or enter a part" /></div>
                  <div><label htmlFor="quantity">Quantity</label><input id="quantity" name="quantity" type="text" inputMode="numeric" placeholder="e.g. 500 pcs" required /></div>
                </div>
                <label htmlFor="message">A little more about your requirement</label>
                <textarea id="message" name="message" rows={3} placeholder="Material, drawing, tolerance or anything else we should know…" />
                <button className="button button-accent form-submit" type="submit">Continue on WhatsApp <WhatsAppMark /></button>
                {submitted && <p className="form-success" role="status">WhatsApp is opening with your enquiry. If it doesn’t open, call us at <a href={`tel:${company.phoneLink}`}>{company.phone}</a>.</p>}
                <p className="form-privacy">Prefer email? <a href={`mailto:${company.email}`}>{company.email}</a></p>
              </form>
            </div>
          </div>
        </section>

        <section className="director-section" aria-labelledby="director-name">
          <div className="container">
            <article className="director-card">
              <div className="director-photo-frame">
                <img
                  src={imagePath('managing-director-mahesh-jondhale.png')}
                  alt="Mr. Mahesh Jondhale, Managing Director"
                  loading="lazy"
                />
              </div>
              <div className="director-copy">
                <div className="eyebrow"><span className="eyebrow-line" /> DIRECT CONTACT</div>
                <h2 id="director-name">Mr. Mahesh Jondhale</h2>
                <p className="director-role">Managing Director 
                </p>
                <p>Leads Aadesh Engineering, a Pune manufacturer of precision-machined auto components from the Talawade plant. Reach him directly for quotes and enquiries.</p>
                <a className="button button-accent" href={`tel:${company.phoneLink}`}>
                  Call {company.phoneLink.slice(3)} <ArrowUpRight size={15} />
                </a>
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <a className="brand brand-light" href="#/">
              <span className="brand-mark"><img src={imagePath('image2.jpeg')} alt="Aadesh Engineering logo" /></span>
              <span className="brand-copy"><strong>AADESH</strong><small>ENGINEERING</small></span>
            </a>
            <p>Precision-machined automotive components, made to your requirements.</p>
          </div>
          <div className="footer-links"><span>EXPLORE</span><a href="#about">About us</a><a href="#capabilities">Machines &amp; capabilities</a><a href="#components">Components</a><a href="#order">How to order</a></div>
          <div className="footer-links"><span>GET IN TOUCH</span><a href={`tel:${company.phoneLink}`}>{company.phone}</a><a href={`mailto:${company.email}`}>{company.email}</a><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.mapQuery)}`} target="_blank" rel="noreferrer">Talawade, Pune <ArrowUpRight size={13} /></a></div>
          <a href="#/" className="back-top">BACK TO TOP <span>↑</span></a>
        </div>
        <div className="container footer-bottom">
          <span>© {currentYear} Aadesh Engineering. All rights reserved.</span>
          <span>Specifications are confirmed at the time of order.</span>
          <span>MADE WITH PRECISION <i>✳</i></span>
        </div>
        <div className="container privacy-row">
          <details className="privacy-notice" id="privacy">
            <summary>Privacy notice</summary>
            <p>This website does not save enquiry details or use analytics. The enquiry form opens WhatsApp. Google Maps may load third-party content. You can also call or email us directly.</p>
          </details>
        </div>
      </footer>

      <a className="floating-whatsapp" href={quickEnquiry('Custom part')} target="_blank" rel="noreferrer" aria-label="Send an order enquiry on WhatsApp"><WhatsAppMark /><span>ENQUIRE</span></a>

      {selectedProduct && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setSelectedProduct(null)
        }}>
          <section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <button className="modal-close" type="button" onClick={() => setSelectedProduct(null)} aria-label="Close part details">×</button>
            <div className="modal-image"><ProductImage product={selectedProduct} /></div>
            <div className="modal-copy">
              <span className="product-category">{selectedProduct.category} · MADE TO ORDER</span>
              <h2 id="modal-title">{selectedProduct.name}</h2>
              <p>{selectedProduct.description}</p>
              <p>{selectedProduct.detail}</p>
              <div className="modal-spec-note">Specifications are indicative and confirmed at the time of order.</div>
              <div className="modal-actions">
                <a className="button button-dark" href={quickEnquiry(selectedProduct.name)} target="_blank" rel="noreferrer">Enquire on WhatsApp <ArrowUpRight /></a>
                <button className="text-link" type="button" onClick={() => startEnquiry(selectedProduct.name)}>Send an enquiry form <ArrowRight /></button>
              </div>
            </div>
          </section>
        </div>
      )}

      {showCertificate && (
        <div className="modal-backdrop certificate-modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setShowCertificate(false)
        }}>
          <section className="certificate-modal" role="dialog" aria-modal="true" aria-labelledby="certificate-modal-title">
            <div className="certificate-modal-header">
              <h2 id="certificate-modal-title">ISO 9001:2015 Certificate</h2>
              <button className="modal-close" type="button" onClick={() => setShowCertificate(false)} aria-label="Close certificate preview" autoFocus>×</button>
            </div>
            <img
              className="certificate-modal-image"
              src={imagePath('iso-certificate-preview.png')}
              alt="Aadesh Engineering ISO 9001:2015 certificate"
            />
          </section>
        </div>
      )}
    </>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [formProduct, setFormProduct] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [showEnquiry, setShowEnquiry] = useState(false)
  useEffect(() => {
    if (showEnquiry) {
      setTimeout(() => {
        document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
      }, 20)
    }
  }, [showEnquiry])

  return (
    <HomePage
      menuOpen={menuOpen}
      setMenuOpen={setMenuOpen}
      selectedProduct={selectedProduct}
      setSelectedProduct={setSelectedProduct}
      formProduct={formProduct}
      setFormProduct={setFormProduct}
      submitted={submitted}
      setSubmitted={setSubmitted}
      setShowEnquiry={setShowEnquiry}
    />
  )
}

export default App
