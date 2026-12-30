import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import {
  CARD_BY_ID,
  COVERFLOW_DECKS,
  DECK_BY_ID,
  MARDIS_META,
  type DeckId,
} from './data/mardisData'
import { HeroMosaicWall } from './components/HeroMosaicWall'
import { CoverflowDeck } from './components/CoverflowDeck'
import { Navbar } from './components/Navbar'
import { BottomDock } from './components/BottomDock'
import { TransitionLoader } from './components/TransitionLoader'
import { SystemDetailView } from './components/SystemDetailView'
import { TerminalDirectory } from './components/TerminalDirectory'
import { AuditModal } from './components/AuditModal'

gsap.registerPlugin(ScrollTrigger)

export function App() {
  const lenisRef = useRef<Lenis | null>(null)
  const curtainRef = useRef<HTMLDivElement>(null)

  const [navVisible, setNavVisible] = useState(false)
  const [heroCovered, setHeroCovered] = useState(false)
  const [activeDeckId, setActiveDeckId] = useState<DeckId | 'hero'>('hero')
  const [menuOpen, setMenuOpen] = useState(false)

  const navVisibleRef = useRef(false)
  const heroCoveredRef = useRef(false)
  const activeDeckRef = useRef<DeckId | 'hero'>('hero')
  const savedScrollYRef = useRef<number | null>(null)
  const hasOverlayHistoryRef = useRef(false)

  // Transition Loader + Detail View state
  const [pendingCardId, setPendingCardId] = useState<string | null>(null)
  const [openCardId, setOpenCardId] = useState<string | null>(null)

  // Terminal Directory state
  const [directoryOpen, setDirectoryOpen] = useState(false)
  const [directoryRowId, setDirectoryRowId] = useState<string | undefined>(undefined)

  // Audit Modal state
  const [auditOpen, setAuditOpen] = useState(false)
  const [auditDefaultTier, setAuditDefaultTier] = useState<string | undefined>(undefined)

  // Deck jump target card index (used by Navbar Sectors -> card 0 & Pricing -> card 3)
  const [deckJump, setDeckJump] = useState<{
    deckId: DeckId
    index: number
    token: number
  } | null>(null)

  const isOverlayActive = Boolean(
    pendingCardId || openCardId || directoryOpen || auditOpen || menuOpen
  )

  // Guarded scroll state updater: ONLY triggers React setState when values actually change
  const syncScrollState = useCallback(() => {
    const y = window.scrollY
    const vh = window.innerHeight

    const nextNavVisible = y > vh * 0.35
    if (nextNavVisible !== navVisibleRef.current) {
      navVisibleRef.current = nextNavVisible
      setNavVisible(nextNavVisible)
    }

    const nextHeroCovered = y >= vh * 0.98
    if (nextHeroCovered !== heroCoveredRef.current) {
      heroCoveredRef.current = nextHeroCovered
      setHeroCovered(nextHeroCovered)
    }

    let nextDeck: DeckId | 'hero' = activeDeckRef.current
    if (y < vh * 0.55) {
      nextDeck = 'hero'
    } else {
      const viewportCenter = vh * 0.45
      for (const deck of COVERFLOW_DECKS) {
        const el = document.getElementById(`deck-${deck.id}`)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= viewportCenter && rect.bottom >= viewportCenter) {
          nextDeck = deck.id
          break
        }
      }
    }

    if (nextDeck !== activeDeckRef.current) {
      activeDeckRef.current = nextDeck
      setActiveDeckId(nextDeck)
    }
  }, [])

  // Sync Lenis smooth scroll with GSAP ticker in ONE RAF loop with full cleanup
  useEffect(() => {
    syncScrollState()

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      window.addEventListener('scroll', syncScrollState, { passive: true })
      return () => window.removeEventListener('scroll', syncScrollState)
    }

    const lenis = new Lenis({
      autoRaf: false,
      duration: 1.1,
      smoothWheel: true,
      touchMultiplier: 1.35,
    })
    lenisRef.current = lenis

    const onLenisScroll = () => {
      ScrollTrigger.update()
      syncScrollState()
    }
    lenis.on('scroll', onLenisScroll)

    const rafCallback = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(rafCallback)
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.off('scroll', onLenisScroll)
      gsap.ticker.remove(rafCallback)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [syncScrollState])

  // Pause Lenis scrolling & preserve exact scroll position + Android/browser Back button support when an overlay is open
  useEffect(() => {
    const lenis = lenisRef.current
    if (isOverlayActive) {
      if (savedScrollYRef.current === null) {
        savedScrollYRef.current = window.scrollY
      }
      if (!hasOverlayHistoryRef.current) {
        window.history.pushState({ mardisOverlay: true }, '')
        hasOverlayHistoryRef.current = true
      }
      lenis?.stop()
    } else {
      const restoreY = savedScrollYRef.current
      savedScrollYRef.current = null
      hasOverlayHistoryRef.current = false
      lenis?.start()
      if (restoreY !== null && Math.abs(window.scrollY - restoreY) > 4) {
        if (lenis) {
          lenis.scrollTo(restoreY, { immediate: true, force: true })
        } else {
          window.scrollTo(0, restoreY)
        }
      }
    }
  }, [isOverlayActive])

  // Intercept browser / mobile hardware Back button to close active overlay instead of resetting to page 1
  useEffect(() => {
    const handlePopState = () => {
      if (!hasOverlayHistoryRef.current) return
      hasOverlayHistoryRef.current = false
      setAuditOpen(false)
      setOpenCardId(null)
      setPendingCardId(null)
      setDirectoryOpen(false)
      setMenuOpen(false)
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const activeAccent = useMemo(() => {
    if (activeDeckId === 'hero') return '#0C0A09'
    return DECK_BY_ID[activeDeckId]?.accent ?? '#C45B1A'
  }, [activeDeckId])

  const scrollToTop = useCallback(() => {
    setMenuOpen(false)
    setDirectoryOpen(false)
    setOpenCardId(null)
    if (lenisRef.current) {
      lenisRef.current.start()
      lenisRef.current.scrollTo(0, { duration: 1.0, force: true })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  const scrollToDeck = useCallback((deckId: DeckId, cardIndex?: number) => {
    setMenuOpen(false)
    setDirectoryOpen(false)
    setOpenCardId(null)

    if (typeof cardIndex === 'number') {
      setDeckJump({ deckId, index: cardIndex, token: Date.now() })
    }

    const target = document.getElementById(`deck-${deckId}`)
    if (!target) return

    if (lenisRef.current) {
      lenisRef.current.start()
      lenisRef.current.scrollTo(target, { duration: 1.05, force: true })
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const handleSelectCard = useCallback((cardId: string) => {
    if (!CARD_BY_ID[cardId]) return
    setDirectoryOpen(false)
    setMenuOpen(false)
    setPendingCardId(cardId)
  }, [])

  const handleLoaderComplete = useCallback(() => {
    setOpenCardId(pendingCardId)
    setPendingCardId(null)
  }, [pendingCardId])

  const handleOpenDirectory = useCallback((rowId?: string) => {
    setDirectoryRowId(rowId)
    setDirectoryOpen(true)
  }, [])

  const handleOpenAudit = useCallback((defaultTier?: string) => {
    setAuditDefaultTier(defaultTier)
    setAuditOpen(true)
  }, [])

  const pendingCard = pendingCardId ? CARD_BY_ID[pendingCardId] : null
  const pendingAccent = pendingCard ? DECK_BY_ID[pendingCard.deckId].accent : '#C45B1A'
  const openCard = openCardId ? CARD_BY_ID[openCardId] : null

  return (
    <div className="relative min-h-screen bg-[#0C0A09] text-[#F5F5F4] overflow-x-clip">
      {/* Persistent Top Sticky Navbar (fades in on curtain scroll) */}
      <Navbar
        visible={navVisible}
        activeAccent={activeAccent}
        onScrollToTop={scrollToTop}
        onScrollToDeck={scrollToDeck}
        onOpenDirectory={handleOpenDirectory}
        onOpenAudit={handleOpenAudit}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      {/* SECTION 1 — 3D Perspective Tilted Mosaic Wall Hero (Middle row interactive; paused when off-screen) */}
      <HeroMosaicWall onSelectCard={handleSelectCard} paused={heroCovered || isOverlayActive} />

      {/* TRANSITION 1 — Rounded Dark Curtain Scroll-Up over Hero */}
      <main
        ref={curtainRef}
        className="relative z-20 rounded-t-[28px] md:rounded-t-[36px] bg-[#0C0A09] border-t border-white/15 shadow-[0_-28px_90px_rgba(0,0,0,0.9)] overflow-x-clip"
      >
        {/* Subtle Top Rim Highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
        />

        {/* SECTION 2 — 5 Color-Themed 3D Coverflow Decks */}
        {COVERFLOW_DECKS.map((deck) => (
          <CoverflowDeck
            key={deck.id}
            deck={deck}
            isActiveDeck={activeDeckId === deck.id && !isOverlayActive}
            jumpToCard={deckJump?.deckId === deck.id ? { index: deckJump.index, token: deckJump.token } : null}
            onSelectCard={handleSelectCard}
            onOpenDirectory={handleOpenDirectory}
          />
        ))}

        {/* Subtle Footer Line after final deck */}
        <footer className="relative z-20 border-t border-white/10 bg-[#0C0A09] px-6 pt-10 pb-28 text-center">
          <p className="font-mono-tech text-[11px] tracking-[0.12em] text-white/45">
            © 2026 {MARDIS_META.brand} · {MARDIS_META.city} · Founded by {MARDIS_META.founder}
          </p>
        </footer>
      </main>

      {/* Persistent Bottom Floating Pill Dock (hidden while fullscreen detail/terminal is open) */}
      {!openCardId && !directoryOpen && !auditOpen && (
        <BottomDock
          activeAccent={activeAccent}
          activeDeckId={activeDeckId}
          onScrollToTop={scrollToTop}
          onScrollToDeck={scrollToDeck}
          onOpenDirectory={handleOpenDirectory}
        />
      )}

      {/* TRANSITION 2 — Fullscreen Dotted-Ring Preloader */}
      <TransitionLoader
        visible={Boolean(pendingCardId)}
        accentColor={pendingAccent}
        label={pendingCard ? `LOADING // ${pendingCard.title}` : 'LOADING SYSTEM'}
        onComplete={handleLoaderComplete}
      />

      {/* DETAIL VIEW — Editorial System / Case Study Page */}
      <SystemDetailView
        card={openCard}
        onClose={() => setOpenCardId(null)}
        onBookAudit={(tier) => {
          setOpenCardId(null)
          handleOpenAudit(tier)
        }}
      />

      {/* TERMINAL DIRECTORY EXPLORER + DIAGONAL WIPE */}
      <TerminalDirectory
        open={directoryOpen}
        initialRowId={directoryRowId}
        onClose={() => setDirectoryOpen(false)}
        onSelectCard={handleSelectCard}
        onBookAudit={(tier) => {
          setDirectoryOpen(false)
          handleOpenAudit(tier)
        }}
      />

      {/* ADMIN-READY "LET'S TALK" AUDIT BOOKING MODAL */}
      <AuditModal
        open={auditOpen}
        defaultTier={auditDefaultTier}
        onClose={() => setAuditOpen(false)}
      />
    </div>
  )
}

export default App
