'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '#hero', label: 'Overview' },
    { href: '#services-lcd', label: 'Display' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#services-logic', label: 'Logic Board' },
    { href: '#services-housing', label: 'Housing' },
    { href: '#articles', label: 'Artikel' },
    { href: '#lokasi', label: 'Lokasi' },
  ]

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const targetId = href.replace('#', '')
    const element = document.getElementById(targetId)
    if (element) {
      e.preventDefault()
      element.scrollIntoView({ behavior: 'smooth' })
    } else {
      e.preventDefault()
      window.location.href = '/' + href
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <>
      <nav className={`fixed top-0 w-full z-[200] glass-panel border-b-0 h-16 transition-all duration-300 ${isScrolled ? 'bg-black/80' : ''}`}>
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-tight flex items-center gap-2 text-white">
            <i className="fab fa-apple text-2xl" />
            BSS.id
            <span className="text-gray-500 font-thin text-sm tracking-widest">Service iPhone Lumajang</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8 text-xs font-medium tracking-wide text-gray-400 uppercase">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <a
            href="https://csbss.online/"
            className="hidden sm:block glass-button px-5 py-2 rounded-full text-xs font-bold tracking-wide"
          >
            Book Repair
          </a>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'} text-xl`} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <button
          className="absolute top-6 right-6 text-white p-2"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-label="Close menu"
        >
          <i className="fas fa-times text-2xl" />
        </button>

        <div className="flex flex-col items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-2xl font-bold text-white hover:text-gray-300 transition-colors cursor-pointer"
            >
              {link.label}
            </a>
          ))}

          <a
            href="https://csbss.online/"
            className="mt-8 bg-white text-black px-8 py-4 rounded-full font-bold"
          >
            <i className="fab fa-whatsapp mr-2" /> Book Repair
          </a>
        </div>
      </div>
    </>
  )
}
