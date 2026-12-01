import { Flower2, Heart, MessageCircle, Sparkles } from 'lucide-react'

const WHATSAPP_NUMBER = '573217972738'

const products = [
  {
    id: 1,
    name: 'Ramo rojo de tres rosas',
    description: 'Rosas rojas con tarjeta de mensaje y presentación especial para regalo.',
    file: '/productos/rosa1.jpeg',
    type: 'image',
    featured: true,
  },
  {
    id: 2,
    name: 'Rosas moradas en caja corazón',
    description: 'Arreglo en tonos morados acompañado de peluche, ideal para sorprender.',
    file: '/productos/rosa2.jpeg',
    type: 'image',
    featured: false,
  },
  {
    id: 3,
    name: 'Ramo rojo con mariposa',
    description: 'Rosas rojas con una mariposa decorativa y empaque de regalo.',
    file: '/productos/rosa3.jpeg',
    type: 'image',
    featured: false,
  },
  {
    id: 4,
    name: 'Rosa roja con tarjeta',
    description: 'Un detalle floral con mensaje para una ocasión especial.',
    file: '/productos/rosa4.jpeg',
    type: 'image',
    featured: false,
  },
  {
    id: 5,
    name: 'Ramo de rosas amarillas',
    description: 'Ramo de rosas amarillas acompañado de una tarjeta decorativa.',
    file: '/productos/rosa5.jpeg',
    type: 'image',
    featured: false,
  },
  {
    id: 6,
    name: 'Edición Especial en Movimiento',
    description: 'Muestra en video de los detalles y acabados brillantes en vivo.',
    file: '/productos/rosa6.mp4',
    type: 'video',
    featured: true,
  },
]

const pageStyles = `
  .site-shell {
    min-height: 100vh;
    overflow: hidden;
    color: #38252d;
    background: #fbf7f5;
  }

  .announcement {
    padding: 9px 20px;
    color: #fff8f5;
    background: #71394b;
    text-align: center;
    font-size: 0.78rem;
    letter-spacing: 0.04em;
  }

  .site-header {
    position: sticky;
    top: 0;
    z-index: 20;
    border-bottom: 1px solid rgba(75, 43, 53, 0.1);
    background: rgba(251, 247, 245, 0.94);
    backdrop-filter: blur(14px);
  }

  .header-inner,
  .hero-inner,
  .catalog,
  .footer-inner {
    width: min(1120px, calc(100% - 48px));
    margin: 0 auto;
  }

  .header-inner {
    min-height: 76px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
  }

  .brand {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    color: #38252d;
    text-decoration: none;
  }

  .brand-mark {
    display: grid;
    width: 42px;
    height: 42px;
    place-items: center;
    border-radius: 50%;
    color: #fff;
    background: #9c435a;
  }

  .brand-name {
    display: grid;
    gap: 1px;
  }

  .brand-name strong {
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 1.1rem;
    font-weight: 600;
    letter-spacing: 0.01em;
  }

  .brand-name span {
    color: #806b70;
    font-size: 0.68rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  .header-actions {
    display: flex;
    align-items: center;
    gap: 24px;
  }

  .nav-link {
    color: #5e454e;
    font-size: 0.9rem;
    font-weight: 600;
    text-decoration: none;
  }

  .nav-link:hover {
    color: #9c435a;
  }

  .whatsapp-link {
    display: inline-flex;
    min-height: 44px;
    align-items: center;
    justify-content: center;
    gap: 9px;
    padding: 0 18px;
    border: 0;
    border-radius: 999px;
    color: #fff;
    background: #22734f;
    box-shadow: 0 7px 18px rgba(34, 115, 79, 0.16);
    font-size: 0.88rem;
    font-weight: 700;
    text-decoration: none;
    transition: background 160ms ease, transform 160ms ease;
  }

  .whatsapp-link:hover {
    transform: translateY(-2px);
    background: #195e40;
  }

  .hero {
    position: relative;
    padding: 76px 0 68px;
    background:
      radial-gradient(ellipse at 82% 16%, rgba(232, 199, 193, 0.35), transparent 34%),
      linear-gradient(130deg, #fbf7f5 20%, #f7eeea 100%);
  }

  .hero-inner {
    display: grid;
    min-height: 390px;
    grid-template-columns: minmax(0, 1.1fr) minmax(290px, 0.9fr);
    align-items: center;
    gap: 52px;
  }

  .eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin: 0 0 18px;
    color: #9c435a;
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  .hero h1 {
    max-width: 640px;
    margin: 0;
    color: #39232c;
    font-family: Georgia, 'Times New Roman', serif;
    font-size: clamp(2.6rem, 5vw, 4.4rem);
    font-weight: 500;
    letter-spacing: -0.045em;
    line-height: 1.04;
  }

  .hero h1 span {
    color: #9c435a;
    font-style: italic;
  }

  .hero-copy {
    max-width: 520px;
    margin: 21px 0 27px;
    color: #725e64;
    font-size: 1rem;
    line-height: 1.75;
  }

  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
  }

  .catalog-link {
    display: inline-flex;
    min-height: 46px;
    align-items: center;
    padding: 0 18px;
    border: 1px solid rgba(113, 57, 75, 0.25);
    border-radius: 999px;
    color: #71394b;
    font-size: 0.9rem;
    font-weight: 700;
    text-decoration: none;
    transition: background 160ms ease;
  }

  .catalog-link:hover {
    background: rgba(113, 57, 75, 0.07);
  }

  .hero-art {
    position: relative;
    display: grid;
    min-height: 330px;
    place-items: center;
  }

  .flower-orbit {
    position: relative;
    display: grid;
    width: min(310px, 72vw);
    aspect-ratio: 1;
    place-items: center;
    border: 1px solid rgba(156, 67, 90, 0.14);
    border-radius: 48% 52% 50% 50%;
    color: #9c435a;
    background:
      radial-gradient(circle at 50% 48%, #fffaf7 0 31%, transparent 32%),
      radial-gradient(circle at 50% 50%, #f1d8d5 0 56%, #f7e9e5 57% 70%, transparent 71%);
    box-shadow: 0 30px 70px rgba(113, 57, 75, 0.12);
    transform: rotate(-8deg);
  }

  .flower-orbit > svg {
    transform: rotate(8deg);
  }

  .hero-heart {
    position: absolute;
    right: 12%;
    bottom: 17%;
    display: grid;
    width: 66px;
    height: 66px;
    place-items: center;
    border: 5px solid #fbf7f5;
    border-radius: 50%;
    color: #fff;
    background: #9c435a;
    box-shadow: 0 10px 24px rgba(113, 57, 75, 0.2);
  }

  .hero-note {
    position: absolute;
    left: 0;
    bottom: 12%;
    max-width: 185px;
    padding: 14px 17px;
    border: 1px solid rgba(75, 43, 53, 0.08);
    border-radius: 16px;
    color: #654b54;
    background: rgba(255, 253, 251, 0.92);
    box-shadow: 0 14px 32px rgba(75, 43, 53, 0.1);
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 1rem;
    font-style: italic;
    line-height: 1.35;
    transform: rotate(-4deg);
  }

  .catalog {
    padding-top: 68px;
    padding-bottom: 82px;
    scroll-margin-top: 100px;
  }

  .section-heading {
    display: flex;
    align-items: end;
    justify-content: space-between;
    gap: 20px;
    margin-bottom: 28px;
  }

  .section-kicker {
    margin: 0 0 8px;
    color: #9c435a;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.13em;
    text-transform: uppercase;
  }

  .section-heading h2 {
    margin: 0;
    color: #39232c;
    font-family: Georgia, 'Times New Roman', serif;
    font-size: clamp(2rem, 4vw, 2.8rem);
    font-weight: 500;
    letter-spacing: -0.035em;
  }

  .section-note {
    max-width: 280px;
    margin: 0;
    color: #806b70;
    font-size: 0.88rem;
    line-height: 1.6;
  }

  .product-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 22px;
  }

  .product-card {
    display: flex;
    min-width: 0;
    flex-direction: column;
    overflow: hidden;
    border: 1px solid rgba(75, 43, 53, 0.1);
    border-radius: 18px;
    background: #fffdfb;
    box-shadow: 0 12px 30px rgba(75, 43, 53, 0.055);
    transition: box-shadow 180ms ease, transform 180ms ease;
  }

  .product-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 18px 38px rgba(75, 43, 53, 0.11);
  }

  .product-media {
    position: relative;
    overflow: hidden;
    aspect-ratio: 4 / 3;
    background: #f0e7e2;
  }

  .product-media img,
  .product-media video {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 70%;
  }

  .product-media video {
    object-position: center;
    background: #2f2429;
  }

  .featured-badge {
    position: absolute;
    top: 13px;
    left: 13px;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 10px;
    border: 1px solid rgba(255, 255, 255, 0.75);
    border-radius: 999px;
    color: #71394b;
    background: rgba(255, 250, 247, 0.92);
    font-size: 0.7rem;
    font-weight: 700;
  }

  .product-details {
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: flex-start;
    padding: 20px;
  }

  .product-title {
    margin: 0;
    color: #39232c;
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 1.22rem;
    font-weight: 600;
    line-height: 1.3;
  }

  .product-description {
    margin: 9px 0 18px;
    color: #806b70;
    font-size: 0.88rem;
    line-height: 1.6;
  }

  .product-price {
    margin: auto 0 16px;
    color: #806b70;
    font-size: 0.8rem;
    font-weight: 600;
  }

  .product-cta {
    width: 100%;
    min-height: 46px;
  }

  .site-footer {
    padding: 32px 0;
    color: #f8eceb;
    background: #38252d;
  }

  .footer-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }

  .footer-brand {
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 1.1rem;
  }

  .footer-copy {
    margin: 0;
    color: #d7c3c6;
    font-size: 0.82rem;
    line-height: 1.6;
    text-align: right;
  }

  @media (max-width: 850px) {
    .hero {
      padding: 58px 0;
    }

    .hero-inner {
      grid-template-columns: minmax(0, 1fr) minmax(230px, 0.8fr);
      gap: 22px;
    }

    .hero-art {
      min-height: 280px;
    }

    .product-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 620px) {
    .announcement {
      padding: 8px 12px;
      font-size: 0.7rem;
    }

    .header-inner,
    .hero-inner,
    .catalog,
    .footer-inner {
      width: min(100% - 32px, 480px);
    }

    .header-inner {
      min-height: 68px;
      gap: 10px;
    }

    .brand-mark {
      width: 38px;
      height: 38px;
    }

    .brand-name strong {
      font-size: 0.96rem;
    }

    .brand-name span {
      font-size: 0.58rem;
    }

    .header-actions {
      gap: 0;
    }

    .nav-link {
      display: none;
    }

    .header-contact {
      min-height: 40px;
      padding: 0 12px;
      font-size: 0.78rem;
    }

    .hero {
      padding: 51px 0 46px;
    }

    .hero-inner {
      grid-template-columns: 1fr;
      gap: 24px;
    }

    .hero h1 {
      font-size: clamp(2.45rem, 12vw, 3.5rem);
    }

    .hero-copy {
      margin: 16px 0 22px;
      font-size: 0.92rem;
    }

    .hero-art {
      min-height: 245px;
    }

    .flower-orbit {
      width: 230px;
    }

    .hero-note {
      left: 1%;
      bottom: 8%;
      max-width: 155px;
      font-size: 0.88rem;
    }

    .hero-heart {
      right: 7%;
      bottom: 12%;
      width: 56px;
      height: 56px;
    }

    .catalog {
      padding-top: 48px;
      padding-bottom: 56px;
      scroll-margin-top: 82px;
    }

    .section-heading {
      display: block;
      margin-bottom: 20px;
    }

    .section-note {
      margin-top: 9px;
    }

    .product-grid {
      grid-template-columns: 1fr;
      gap: 16px;
    }

    .product-media {
      aspect-ratio: 1.1 / 1;
    }

    .product-details {
      padding: 18px;
    }

    .footer-inner {
      align-items: flex-start;
      flex-direction: column;
      gap: 12px;
    }

    .footer-copy {
      text-align: left;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      scroll-behavior: auto !important;
      transition-duration: 0.01ms !important;
    }
  }
`

function getWhatsAppUrl(product) {
  const message = product
    ? `¡Hola! Vi su página web y quisiera cotizar este diseño: *${product.name}*. ¿Me comparten el precio y la disponibilidad?`
    : '¡Hola! Vi su página web y quisiera información sobre sus rosas eternas.'

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

function App() {
  return (
    <div className="site-shell" id="inicio">
      <style>{pageStyles}</style>

      <div className="announcement">
        Detalles hechos con amor · Envíos en Popayán
      </div>

      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#inicio" aria-label="Rosas Eternas Katerine, inicio">
            <span className="brand-mark" aria-hidden="true">
              <Flower2 size={23} />
            </span>
            <span className="brand-name">
              <strong>Rosas Eternas Katerine</strong>
              <span>Detalles que perduran</span>
            </span>
          </a>

          <nav className="header-actions" aria-label="Navegación principal">
            <a className="nav-link" href="#coleccion">Colección</a>
            <a
              className="whatsapp-link header-contact"
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={17} aria-hidden="true" />
              <span>Escríbenos</span>
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-inner">
            <div className="hero-content">
              <p className="eyebrow">
                <Sparkles size={16} aria-hidden="true" />
                Un regalo para recordar
              </p>
              <h1 id="hero-title">
                Regala un detalle que florece <span>para siempre.</span>
              </h1>
              <p className="hero-copy">
                Rosas eternas y arreglos hechos a mano para celebrar esos momentos que merecen durar.
                Encuentra tu favorito y cotízalo directamente por WhatsApp.
              </p>
              <div className="hero-actions">
                <a className="catalog-link" href="#coleccion">Ver la colección</a>
                <a
                  className="whatsapp-link"
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  Cotizar por WhatsApp
                </a>
              </div>
            </div>

            <div className="hero-art" aria-hidden="true">
              <div className="flower-orbit">
                <Flower2 size={148} strokeWidth={0.85} />
              </div>
              <span className="hero-heart"><Heart size={25} fill="currentColor" /></span>
              <span className="hero-note">Un pequeño gesto, un recuerdo para siempre</span>
            </div>
          </div>
        </section>

        <section className="catalog" id="coleccion" aria-labelledby="catalog-title">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Hechos para sorprender</p>
              <h2 id="catalog-title">Nuestra colección</h2>
            </div>
            <p className="section-note">
              Elige un diseño y escríbenos para consultar disponibilidad o personalizar tu regalo.
            </p>
          </div>

          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-media">
                  {product.featured && (
                    <span className="featured-badge">
                      <Heart size={13} fill="currentColor" aria-hidden="true" />
                      Destacado
                    </span>
                  )}
                  {product.type === 'video' ? (
                    <video
                      src={product.file}
                      controls
                      muted
                      playsInline
                      preload="metadata"
                      aria-label={`Video de ${product.name}`}
                    />
                  ) : (
                    <img
                      src={product.file}
                      alt={product.name}
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                </div>

                <div className="product-details">
                  <h3 className="product-title">{product.name}</h3>
                  <p className="product-description">{product.description}</p>
                  <p className="product-price">Precio y disponibilidad por WhatsApp</p>
                  <a
                    className="whatsapp-link product-cta"
                    href={getWhatsAppUrl(product)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Cotizar ${product.name} por WhatsApp`}
                  >
                    <MessageCircle size={18} aria-hidden="true" />
                    Cotizar este diseño
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <Heart size={20} fill="currentColor" aria-hidden="true" />
            <span>Rosas Eternas Katerine</span>
          </div>
          <p className="footer-copy">
            Hecho a mano con amor · Envíos a nivel nacional · Contraentrega en la ciudad de Popayán <br />
            Cotizaciones y detalles personalizados por WhatsApp
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
