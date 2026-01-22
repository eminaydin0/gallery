import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block">
              <span className="font-serif text-2xl font-bold text-foreground">
                Ben Bri <span className="text-primary">Galeri</span>
              </span>
            </Link>
            <p className="text-muted-foreground mt-4 max-w-xs">
              Lüks ve premium araçların adresi. 12 yılı aşkın tecrübe ile hizmetinizdeyiz.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-bold text-foreground mb-4">Hızlı Bağlantılar</h4>
            <nav className="flex flex-col gap-2">
              <Link href="#araclar" className="text-muted-foreground hover:text-primary transition-colors">
                Araçlar
              </Link>
              <Link href="#hakkimizda" className="text-muted-foreground hover:text-primary transition-colors">
                Hakkımızda
              </Link>
              <Link href="#iletisim" className="text-muted-foreground hover:text-primary transition-colors">
                İletişim
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif font-bold text-foreground mb-4">İletişim</h4>
            <div className="space-y-2 text-muted-foreground">
              <p>Atatürk Bulvarı No: 123</p>
              <p>Merkez / İstanbul</p>
              <p>+90 (212) 555 00 00</p>
              <p>info@benbrigaleri.com</p>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 Ben Bri Galeri. Tüm hakları saklıdır.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Gizlilik Politikası
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Kullanım Şartları
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
