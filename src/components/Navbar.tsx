'use client'
import Image from "next/image";
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Menu, X, ChevronDown, Globe } from 'lucide-react'
import { useState, useEffect } from 'react'
import supabase from "@/lib/supabase"
import type { User } from '@supabase/supabase-js'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false)
  const [currentLanguage, setCurrentLanguage] = useState('EN')
  const [user, setUser] = useState<User | null>(null)

   useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
    }
    getUser()

    // ✅ Listen for login/logout changes
    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => {
      authListener.subscription.unsubscribe()
    }
  }, [])

  // ✅ Logout
  const handleLogout = async () => {
    await supabase.auth.signOut()
    setUser(null)
  }

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : 'auto';
  }, [mobileMenuOpen]);

  const toggleLanguageMenu = () => {
    setLanguageMenuOpen(!languageMenuOpen)
  }

  const selectLanguage = (lang: string) => {
    setCurrentLanguage(lang)
    setLanguageMenuOpen(false)
    // Here you would add logic to change the actual language of the site
  }

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur bg-gradient-to-br from-black to-red-500/60 supports-[backdrop-filter]:bg-black/60 border-b border-red-500 shadow-[0_2px_10px_0_rgba(255,0,0,0.4)] selection:bg-red-500">
      <div className="flex h-18 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 z-50">
          <Image
            src="/vgoLogo.png"
            alt="VGO Racing Logo"
            width={140}
            height={140}
            className="object-contain w-auto h-10 md:h-12 min-w-[80px] sm:min-w-[100px]"
          />
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center space-x-6 lg:space-x-10 ml-auto text-white">
          <Link href="/book" className="relative text-sm font-medium transition-all duration-300 hover:scale-105 hover:drop-shadow-[0_0_8px_rgba(239,68,68,0.6)] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-gradient-to-r before:from-red-400 before:to-neutral-50 before:transition-all before:duration-300 hover:before:w-full">
            Book Now
          </Link>
          {/* <Link href="/competition" className="relative text-sm font-medium transition-all duration-300 hover:scale-105 hover:drop-shadow-[0_0_8px_rgba(239,68,68,0.6)] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-gradient-to-r before:from-red-400 before:to-neutral-50 before:transition-all before:duration-300 hover:before:w-full">
            Competition
          </Link> */}
          <Link href="/vgospace" className="relative text-sm font-medium transition-all duration-300 hover:scale-105 hover:drop-shadow-[0_0_8px_rgba(239,68,68,0.6)] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-gradient-to-r before:from-red-400 before:to-neutral-50 before:transition-all before:duration-300 hover:before:w-full">
            VGO-Space
          </Link>
          <Link href="/shop" className="relative text-sm font-medium transition-all duration-300 hover:scale-105 hover:drop-shadow-[0_0_8px_rgba(239,68,68,0.6)] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-gradient-to-r before:from-red-400 before:to-neutral-50 before:transition-all before:duration-300 hover:before:w-full">
            Shop
          </Link>
          <Link href="/contact" className="relative text-sm font-medium transition-all duration-300 hover:scale-105 hover:drop-shadow-[0_0_8px_rgba(239,68,68,0.6)] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-gradient-to-r before:from-red-400 before:to-neutral-50 before:transition-all before:duration-300 hover:before:w-full">
            Contact
          </Link>
          
          {/* Language Selector - Desktop */}
          <div className="relative ml-2">
            <button 
              onClick={toggleLanguageMenu}
              className="flex items-center gap-1 px-3 py-1 rounded-md hover:bg-white/10 hover:scale-105 transition-all duration-300 cursor-pointer"
              aria-label="Language selector"
            >
              <Globe size={16} />
              <span className="text-sm font-medium">{currentLanguage}</span>
              <ChevronDown size={16} className={`transition-transform ${languageMenuOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {/* Language Dropdown */}
            {languageMenuOpen && (
              <div className="absolute right-0 mt-2 w-32 bg-black/90 backdrop-blur-sm border border-red-500/30 rounded-md shadow-lg overflow-hidden z-50 animate-in fade-in zoom-in-95">
                <button 
                  onClick={() => selectLanguage('EN')}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-red-900/50 transition-colors ${currentLanguage === 'EN' ? 'bg-red-900/30' : ''}`}
                >
                  English
                </button>
                <button 
                  onClick={() => selectLanguage('ES')}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-red-900/50 transition-colors ${currentLanguage === 'ES' ? 'bg-red-900/30' : ''}`}
                >
                  Español
                </button>
                <button 
                  onClick={() => selectLanguage('FR')}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-red-900/50 transition-colors ${currentLanguage === 'FR' ? 'bg-red-900/30' : ''}`}
                >
                  Français
                </button>
              </div>
            )}
          </div>

          {/* ✅ Auth Buttons (only show when logged out) */}
          {!user ? (
            <div className="flex space-x-2 ml-4">
              <Link href="/login">
                <Button className="text-xs sm:text-sm cursor-pointer">
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button className="text-xs sm:text-sm cursor-pointer">
                  Register
                </Button>
              </Link>
            </div>
          ) : (
            <div className="flex space-x-2 ml-4">
              <Link href="/shop">
                <Button className="text-xs sm:text-sm cursor-pointer flex items-center gap-2">
                  <div className="flex flex-col items-center gap-0.5">
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="18" 
                      height="18" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    >
                      <circle cx="9" cy="21" r="1" />
                      <circle cx="20" cy="21" r="1" />
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                    </svg>
                    <span className="text-xs font-semibold">0</span>
                  </div>
                  Cart
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button className="text-xs sm:text-sm cursor-pointer flex items-center gap-2">
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="18" 
                    height="18" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  Profile
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          {/* Language Selector - Mobile (only icon) */}

          <button 
            className="text-white z-52 cursor-pointer"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu - Fixed positioning with proper height */}
        <div className={`md:hidden fixed inset-0 bg-gradient-to-b from-red-950 via-black to-red-950
           backdrop-blur-md z-51 flex flex-col items-center justify-center space-y-8 transition-all duration-300 ease-in-out pt-10 pb-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500
          ${mobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'}`}
          style={{ height: '100vh', top: '0' }}
        >
          <div className="overflow-y-auto w-full flex flex-col items-center space-y-6">
            <Link 
              href="/book" 
              className="w-full max-w-xs text-center text-xl font-medium text-white hover:text-red-500 hover:bg-white/85 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_4px_rgba(255,0,0,0.6)] transform py-4 px-10 shadow-[0_0_15px_2px_rgba(255,0,0,0.4)] border border-red-500 rounded-xl"
              onClick={() => setMobileMenuOpen(false)}
            >
              Book Now
            </Link>
            {/* <Link 
              href="/competition" 
              className="w-full max-w-xs text-center text-xl font-medium text-white hover:text-red-500 hover:bg-white/85 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_4px_rgba(255,0,0,0.6)] transform py-4 px-10 shadow-[0_0_15px_2px_rgba(255,0,0,0.4)] border border-red-500 rounded-xl"
              onClick={() => setMobileMenuOpen(false)}
            >
              Competition
            </Link> */}
            <Link 
              href="/vgospace" 
              className="w-full max-w-xs text-center text-xl font-medium text-white hover:text-red-500 hover:bg-white/85 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_4px_rgba(255,0,0,0.6)] transform py-4 px-10 shadow-[0_0_15px_2px_rgba(255,0,0,0.4)] border border-red-500 rounded-xl"
              onClick={() => setMobileMenuOpen(false)}
            >
              VGO-Space
            </Link>
            <Link 
              href="/shop" 
              className="w-full max-w-xs text-center text-xl font-medium text-white hover:text-red-500 hover:bg-white/85 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_4px_rgba(255,0,0,0.6)] transform py-4 px-10 shadow-[0_0_15px_2px_rgba(255,0,0,0.4)] border border-red-500 rounded-xl"
              onClick={() => setMobileMenuOpen(false)}
            >
              Shop
            </Link>
            <Link 
              href="/contact" 
              className="w-full max-w-xs text-center text-xl font-medium text-white hover:text-red-500 hover:bg-white/85 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_4px_rgba(255,0,0,0.6)] transform py-4 px-10 shadow-[0_0_15px_2px_rgba(255,0,0,0.4)] border border-red-500 rounded-xl"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>
            
            {/* Language Selector - Mobile Expanded */}
            <div className="w-full max-w-xs px-4 mt-4">
              <div className="relative">
                <button 
                  onClick={() => setLanguageMenuOpen(!languageMenuOpen)}
                  className="w-full flex items-center justify-between px-4 py-3 bg-black/30 border border-red-500/50 rounded-lg text-white"
                >
                  <div className="flex items-center gap-2">
                    <Globe size={18} />
                    <span>Language ({currentLanguage})</span>
                  </div>
                  <ChevronDown size={18} className={`transition-transform ${languageMenuOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {languageMenuOpen && (
                  <div className="mt-1 w-full bg-black/70 backdrop-blur-sm border border-red-500/30 rounded-md overflow-hidden animate-in fade-in zoom-in-95">
                    <button 
                      onClick={() => {
                        selectLanguage('EN');
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full text-white text-left px-4 py-3 hover:bg-red-900/50 transition-colors ${currentLanguage === 'EN' ? 'bg-red-900/30' : ''}`}
                    >
                      English
                    </button>
                    <button 
                      onClick={() => {
                        selectLanguage('ES');
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full text-white text-left px-4 py-3 hover:bg-red-900/50 transition-colors ${currentLanguage === 'ES' ? 'bg-red-900/30' : ''}`}
                    >
                      Español
                    </button>
                    <button 
                      onClick={() => {
                        selectLanguage('FR');
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full text-white text-left px-4 py-3 hover:bg-red-900/50 transition-colors ${currentLanguage === 'FR' ? 'bg-red-900/30' : ''}`}
                    >
                      Français
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* ✅ Auth Buttons - Mobile */}
            {!user ? (
              <div className="flex flex-col space-y-4 mt-4 w-full max-w-xs px-4">
                <Link href="/login">
                  <Button 
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-3 px-6"
                  >
                    Login
                  </Button>
                </Link>
                <Link href="/register">
                  <Button 
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-3 px-6"
                  >
                    Register
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="flex flex-col space-y-4 mt-4 w-full max-w-xs px-4">
                <Link href="/dashboard">
                  <Button 
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-3 px-6 flex items-center justify-center gap-2"
                  >
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="18" 
                      height="18" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    >
                      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                    Profile
                  </Button>
                </Link>
                <Link href="/shop">
                  <Button 
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-3 px-6 flex items-center justify-center gap-2"
                  >
                    <div className="flex flex-col items-center gap-1">
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="20" 
                        height="20" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                      >
                        <circle cx="9" cy="21" r="1" />
                        <circle cx="20" cy="21" r="1" />
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                      </svg>
                      <span className="text-xs font-semibold">0</span> {/*Hardcoded cart number */}
                    </div>
                    Cart
                  </Button>
                </Link>
              </div>
            )}
          </div>
          <div className="absolute bottom-16 flex items-center space-x-4 text-white opacity-50 text-sm">
            <span>+91 7022254378</span>
            <span>•</span>
            <Link href="mailto:info@vgoracing.com">info@vgoracing.com</Link>
          </div>
        </div>
      </div>
    </nav>
  )
}