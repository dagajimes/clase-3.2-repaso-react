import React from 'react'
import { Truck, Package, Shield, Clock, MapPin, Headphones, BaggageClaim } from 'lucide-react'; // servicio 1

const Servicios = () => {

    const servicios = [
    { icon: <Truck size={40} />, titulo: 'Transporte de Carga', desc: 'Servicio nacional e internacional con flota propia', color: '#4361ee' },
    { icon: <Package size={40} />, titulo: 'Almacenamiento', desc: 'Bodegas climatizadas y seguras', color: '#f72585' },
    { icon: <Shield size={40} />, titulo: 'Carga Asegurada', desc: 'Protección total para tu mercancía', color: '#4cc9f0' },
    { icon: <Clock size={40} />, titulo: 'Entrega Express', desc: 'Servicio 24/48 horas', color: '#f8961e' },
    { icon: <MapPin size={40} />, titulo: 'Rastreo GPS', desc: 'Seguimiento en tiempo real', color: '#43aa8b' },
    { icon: <Headphones size={40} />, titulo: 'Soporte 24/7', desc: 'Atención al cliente permanente', color: '#9c89b8' },
    { icon: <BaggageClaim size={40} />, titulo: 'Gestión Aduanera', desc: 'Trámites completos', color: '#9c89b8' }
  ];

  return (
    <>
    <section className="position-relative overflow-hidden" 
        style={{
            background: 'linear-gradient(135deg, #1e1e2e 0%, #2d1b14 50%, #0f1419 100%)'
        }}>
    {/* Overlay glow sutil */}
    <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'radial-gradient(circle at 30% 20%, rgba(0, 255, 136, 0.1) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(0, 255, 136, 0.08) 0%, transparent 50%)',
        zIndex: 1
    }} />
    
    <div className="container py-5 position-relative" style={{zIndex: 2}}>
        <div className="text-center mb-5">
            <span className="badge px-3 py-2 mb-3 fw-semibold" style={{
                background: 'rgba(0, 255, 136, 0.2)',
                color: '#00ff88',
                border: '2px solid rgba(0, 255, 136, 0.5)',
                fontFamily: "'Orbitron', monospace",
                fontSize: '1.1rem',
                textTransform: 'uppercase',
                letterSpacing: '2px',
                backdropFilter: 'blur(10px)'
            }}>
                🌵 NUESTROS SERVICIOS
            </span>
            <h2 className="display-4 fw-bold mb-3" style={{
                color: '#ffffff',
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 'clamp(2.5rem, 6vw, 4rem)',
                fontWeight: '900',  /* ✅ Título en negrita extra */
                letterSpacing: '4px',
                textTransform: 'uppercase',
                background: 'linear-gradient(135deg, #ffffff 0%, #00ff88 50%, #ffffff 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textShadow: '0 0 30px rgba(0, 255, 136, 0.5)'
            }}>
                Soluciones logísticas integrales
            </h2>
            <p className="lead mx-auto" style={{ 
                maxWidth: '700px',
                color: 'rgba(255, 255, 255, 0.85)',
                fontFamily: "'Orbitron', monospace",
                fontWeight: '700',  /* ✅ Texto en negrita */
                fontSize: '1.2rem',
                letterSpacing: '1px'
            }}>
                Ofrecemos una amplia gama de servicios diseñados para cubrir todas tus necesidades de transporte y almacenamiento.
            </p>
        </div>

        <div className="row g-4">
            {servicios.map((servicio, index) => (
                <div className="col-md-6 col-lg-4" key={index}>
                    <div className="card h-100 border-0 cactus-card position-relative overflow-hidden">
                        <div className="card-body text-center p-5" style={{
                            background: 'rgba(255, 255, 255, 0.05)',
                            backdropFilter: 'blur(15px)',
                            border: '1px solid rgba(0, 255, 136, 0.2)',
                            borderRadius: '25px',
                            color: '#ffffff',
                            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
                        }}>
                            <div className="d-inline-flex p-4 mb-4 rounded-4 position-relative" 
                                 style={{ 
                                    background: 'rgba(0, 255, 136, 0.15)',
                                    border: '1px solid rgba(0, 255, 136, 0.3)',
                                    backdropFilter: 'blur(10px)',
                                    color: '#00ff88',
                                    fontSize: '2rem'
                                }}>
                                {servicio.icon}
                                <div style={{
                                    position: 'absolute',
                                    top: '-50%',
                                    right: '-50%',
                                    width: '200%',
                                    height: '200%',
                                    background: 'radial-gradient(circle, rgba(0, 255, 136, 0.1) 0%, transparent 70%)',
                                    zIndex: -1
                                }} />
                            </div>
                            <h3 className="h3 fw-bold mb-3" style={{
                                fontFamily: "'Orbitron', monospace",
                                fontWeight: '900',  /* ✅ Título del cuadro en negrita extra */
                                color: '#000000',
                                letterSpacing: '1px'
                            }}>
                                {servicio.titulo}
                            </h3>
                            <p className="mb-4" style={{
                                color: '#000000',  /* ✅ Texto negro/blanco para contraste */
                                fontWeight: '600',  /* ✅ Texto del cuadro en negrita */
                                fontSize: '1rem',
                                lineHeight: '1.6'
                            }}>
                                {servicio.desc}
                            </p>
                            <a href="#" className="cactus-link fw-bold text-decoration-none d-inline-flex align-items-center gap-2" style={{
                                color: '#00ff88',
                                fontFamily: "'Orbitron', monospace",
                                fontSize: '1rem',
                                letterSpacing: '1px',
                                position: 'relative',
                                overflow: 'hidden'
                            }}>
                                Saber más →
                                <div style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: '-100%',
                                    width: '100%',
                                    height: '100%',
                                    background: 'linear-gradient(90deg, transparent, rgba(0, 255, 136, 0.2), transparent)',
                                    transition: 'left 0.5s'
                                }} />
                            </a>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
    <hr className='my-5 border-secondary border-opacity-25' />

    <style jsx>{`
        .cactus-card {
            animation: cardFloat 6s ease-in-out infinite;
        }
        
        .cactus-card:nth-child(1) { animation-delay: 0s; }
        .cactus-card:nth-child(2) { animation-delay: 1s; }
        .cactus-card:nth-child(3) { animation-delay: 2s; }
        .cactus-card:nth-child(4) { animation-delay: 0.5s; }
        .cactus-card:nth-child(5) { animation-delay: 1.5s; }
        .cactus-card:nth-child(6) { animation-delay: 2.5s; }

        .cactus-card:hover {
            transform: translateY(-15px) !important;
            box-shadow: 0 30px 60px rgba(0, 255, 136, 0.4) !important;
        }

        .cactus-card:hover .cactus-link div {
            left: 100% !important;
        }

        .cactus-link:hover {
            color: #ffffff !important;
            text-shadow: 0 0 20px rgba(0, 255, 136, 0.8);
        }

        @keyframes cardFloat {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
        }

        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Orbitron:wght@400;700;900&display=swap');
    `}</style>
</section>


    
    </>
  )
}

export default Servicios