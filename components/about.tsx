import { Shield, Award, Clock, Handshake } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Güvenilir Hizmet",
    description: "12 yıllık tecrübemizle sektörün en güvenilir adresi olmaya devam ediyoruz.",
  },
  {
    icon: Award,
    title: "Kalite Garantisi",
    description: "Tüm araçlarımız detaylı ekspertiz raporlarıyla birlikte sunulmaktadır.",
  },
  {
    icon: Clock,
    title: "Hızlı İşlem",
    description: "Satın alma ve satış işlemlerinizi en kısa sürede tamamlıyoruz.",
  },
  {
    icon: Handshake,
    title: "Müşteri Memnuniyeti",
    description: "5000'den fazla mutlu müşterimizle gurur duyuyoruz.",
  },
]

export function About() {
  return (
    <section id="hakkimizda" className="py-16 md:py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            <p className="text-primary font-medium text-sm tracking-widest uppercase mb-2">
              Hakkımızda
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
              Neden <span className="text-primary">Ben Bri Galeri?</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              2012 yılından bu yana otomotiv sektöründe hizmet veren Ben Bri Galeri, 
              lüks ve premium segment araç alım-satımında uzmanlaşmış bir galeridir. 
              Müşteri memnuniyetini ön planda tutarak, güvenilir ve şeffaf hizmet anlayışımızla 
              sektörün önde gelen isimleri arasında yer almaktayız.
            </p>
            <div className="flex items-center gap-8">
              <div>
                <p className="font-serif text-4xl font-bold text-primary">12+</p>
                <p className="text-sm text-muted-foreground">Yıllık Deneyim</p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <p className="font-serif text-4xl font-bold text-primary">5000+</p>
                <p className="text-sm text-muted-foreground">Mutlu Müşteri</p>
              </div>
            </div>
          </div>

          {/* Right Content - Features Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-6 bg-background rounded-lg border border-border hover:border-primary/50 transition-colors"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif text-lg font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
