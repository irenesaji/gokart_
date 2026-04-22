'use client'
import Image from "next/image";
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Menu, X } from 'lucide-react'
import { useState, useEffect, useCallback, useMemo } from 'react'
import supabase from "@/lib/supabase"
import type { Session, User } from '@supabase/supabase-js'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
    }
    getUser()

    const { data: authListener } = supabase.auth.onAuthStateChange((_event: string, session: Session | null) => {
      setUser(session?.user ?? null)
    })

    return () => {
      authListener.subscription.unsubscribe()
    }
  }, [])

  const handleLogout = useCallback(async () => {
    await supabase.auth.signOut()
    setUser(null)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : 'auto';
  }, [mobileMenuOpen]);

  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), [])

  // Memoize navigation links for better performance
  const navLinks = useMemo(() => [
    { href: '/about', label: 'About Us' },
    { href: '/competition', label: 'Competition' },
    { href: '/events', label: 'Events' },
    { href: '/book', label: 'Pre-Booking' },
    { href: '/faq', label: 'FAQs' },
    { href: '/contact', label: 'Contact' },
  ], [])

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur bg-gradient-to-br from-black to-red-500/60 supports-[backdrop-filter]:bg-black/60 border-b border-red-500 shadow-[0_2px_10px_0_rgba(255,0,0,0.4)] selection:bg-red-500">
      <div className="flex h-18 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 z-50" prefetch={true}>
          <Image
            src="/vgoLogo.png"
            alt="VGO Racing Logo"
            width={140}
            height={140}
            className="object-contain w-auto h-10 md:h-12 min-w-[80px] sm:min-w-[100px]"
            priority
          />
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center space-x-6 lg:space-x-10 ml-auto text-white">
          {navLinks.map(({ href, label }) => (
            <Link 
              key={href}
              href={href} 
              prefetch={true}
              className={href === '/book'
                ? 'rounded-full border border-red-400 bg-red-500/15 px-4 py-2 text-base font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-red-500/25 hover:drop-shadow-[0_0_10px_rgba(239,68,68,0.7)]'
                : 'relative text-base font-medium transition-all duration-300 hover:scale-105 hover:drop-shadow-[0_0_8px_rgba(239,68,68,0.6)] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-gradient-to-r before:from-red-400 before:to-neutral-50 before:transition-all before:duration-300 hover:before:w-full'
              }
            >
              {label}
            </Link>
          ))}

          {/* Auth Buttons */}
          {!user ? (
            <div className="flex space-x-3 ml-4">
              <Link href="/login" prefetch={true}>
                <Button className="text-sm bg-white text-black hover:bg-gray-200 font-semibold cursor-pointer transition-all duration-200">
                  Login
                </Button>
              </Link>
              <Link href="/register" prefetch={true}>
                <Button className="text-sm font-semibold cursor-pointer transition-all duration-200">
                  Register
                </Button>
              </Link>
            </div>
          ) : (
            <div className="flex space-x-3 ml-4">
              <Link href="/dashboard" prefetch={true}>
                <Button className="text-sm cursor-pointer flex items-center gap-2">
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
          <button 
            className="text-white z-52 cursor-pointer"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden fixed inset-0 bg-black/95 backdrop-blur-md z-51 flex flex-col items-center justify-center space-y-8 transition-all duration-300 ease-in-out pt-10 pb-10 ${mobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'}`}
          style={{ height: '100vh', top: '0' }}
        >
          <div className="overflow-y-auto w-full flex flex-col items-center space-y-6">
            {navLinks.map(({ href, label }) => (
              <Link 
                key={href}
                href={href} 
                className={href === '/book'
                  ? 'w-full max-w-xs text-center text-xl font-semibold text-white bg-red-500/20 hover:bg-red-500/35 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_4px_rgba(255,0,0,0.6)] transform py-4 px-10 shadow-[0_0_15px_2px_rgba(255,0,0,0.4)] border border-red-400 rounded-xl'
                  : 'w-full max-w-xs text-center text-xl font-medium text-white hover:text-red-500 hover:bg-white/85 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_4px_rgba(255,0,0,0.6)] transform py-4 px-10 shadow-[0_0_15px_2px_rgba(255,0,0,0.4)] border border-red-500 rounded-xl'
                }
                onClick={closeMobileMenu}
                prefetch={true}
              >
                {label}
              </Link>
            ))}

            {/* Auth Buttons - Mobile */}
            {!user ? (
              <div className="flex flex-col space-y-4 mt-4 w-full max-w-xs px-4">
                <Link href="/login" className="w-full" prefetch={true}>
                  <Button 
                    onClick={closeMobileMenu}
                    className="w-full py-4 px-10 bg-white text-black hover:bg-gray-200 font-semibold text-xl"
                  >
                    Login
                  </Button>
                </Link>
                <Link href="/register" className="w-full" prefetch={true}>
                  <Button 
                    onClick={closeMobileMenu}
                    className="w-full py-4 px-10 bg-white text-black hover:bg-gray-200 font-semibold text-xl"
                  >
                    Register
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="flex flex-col space-y-4 mt-4 w-full max-w-xs px-4">
                <Link href="/dashboard" className="w-full" prefetch={true}>
                  <Button 
                    onClick={closeMobileMenu}
                    className="w-full py-4 px-10 flex items-center justify-center gap-2 text-xl font-semibold"
                  >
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
                      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                    Profile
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