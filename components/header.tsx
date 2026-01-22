"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Phone, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="font-serif text-xl md:text-2xl font-bold text-foreground tracking-tight">
              Ben Bri <span className="text-primary">Galeri</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="#araclar"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Araçlar
            </Link>
            <Link
              href="#hakkimizda"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Hakkımızda
            </Link>
            <Link
              href="#iletisim"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              İletişim
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <Link href="/admin">
              <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground">
                <Settings className="w-4 h-4" />
                Admin
              </Button>
            </Link>
            <Button variant="default" size="sm" className="gap-2">
              <Phone className="w-4 h-4" />
              Bizi Arayın
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Menüyü kapat" : "Menüyü aç"}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col gap-4">
              <Link
                href="#araclar"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Araçlar
              </Link>
              <Link
                href="#hakkimizda"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Hakkımızda
              </Link>
              <Link
                href="#iletisim"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                İletişim
              </Link>
              <Button variant="default" size="sm" className="gap-2 w-fit mt-2">
                <Phone className="w-4 h-4" />
                Bizi Arayın
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
