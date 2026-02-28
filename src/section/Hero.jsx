import { Clock, MapPin, Shield, Truck } from 'lucide-react'
import React from 'react'

const Hero = () => {
  return (
    <>
       <section className="min-vh-100 d-flex align-items-center position-relative overflow-hidden" 
        style={{
            background: 'linear-gradient(135deg, #0a0a0a 0%, #2d1b14 30%, #1a1a2e 70%, #16213e 100%)'
        }}>
    
    {/* Overlay glow verde neón */}
    <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'radial-gradient(circle at 20% 80%, rgba(0, 255, 136, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(0, 255, 136, 0.2) 0%, transparent 50%)',
        animation: 'heroGlow 4s ease-in-out infinite alternate',
        zIndex: 1
    }} />

    <div className="container position-relative" style={{zIndex: 2}}>
        <div className="row g-5 align-items-center">
            {/* Columna izquierda - Contenido */}
            <div className="col-lg-6">
                <div className="pe-lg-5">
                    <span className="badge px-3 py-2 mb-4 fw-semibold" style={{
                        background: 'rgba(0, 255, 136, 0.2)',
                        color: '#00ff88',
                        border: '2px solid rgba(0, 255, 136, 0.5)',
                        fontFamily: "'Orbitron', monospace",
                        fontSize: '1.1rem',
                        textTransform: 'uppercase',
                        letterSpacing: '2px',
                        backdropFilter: 'blur(10px)'
                    }}>
                        🌵 15 AÑOS DE EXPERIENCIA
                    </span>

                    <h1 className="display-4 fw-bold mb-4 lh-1" style={{
                        color: '#ffffff',
                        fontFamily: "'Bebas Neue', sans-serif",
                        fontSize: 'clamp(3rem, 8vw, 5rem)',
                        letterSpacing: '4px',
                        textTransform: 'uppercase',
                        background: 'linear-gradient(135deg, #ffffff 0%, #00ff88 50%, #ffffff 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        textShadow: '0 0 40px rgba(0, 255, 136, 0.6)',
                        animation: 'titleGlow 3s ease-in-out infinite alternate'
                    }}>
                        Transporte seguro y <span style={{color: '#00ff88'}}>confiable</span> en todo el país
                    </h1>

                    <p className="lead mb-5 fs-4" style={{
                        color: 'rgba(255, 255, 255, 0.9)',
                        fontFamily: "'Orbitron', monospace",
                        fontWeight: '400',
                        fontSize: '1.3rem',
                        letterSpacing: '1px'
                    }}>
                        Somos tu socio estratégico en logística, ofreciendo soluciones de transporte terrestre con tecnología de punta y el mejor equipo humano.
                    </p>

                    {/* Features */}
                    <div className="row g-4 mb-5">
                        <div className="col-sm-6">
                            <div className="d-flex align-items-center gap-3">
                                <div className="p-3 rounded-4" style={{
                                    background: 'rgba(0, 255, 136, 0.15)',
                                    border: '1px solid rgba(0, 255, 136, 0.3)',
                                    backdropFilter: 'blur(10px)'
                                }}>
                                    <Truck size={28} style={{color: '#00ff88'}} />
                                </div>
                                <div>
                                    <h5 className="fw-bold mb-1" style={{color: '#ffffff'}}>Flota propia</h5>
                                    <p className="mb-0" style={{color: 'rgba(255, 255, 255, 0.8)'}}>20+ unidades</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-sm-6">
                            <div className="d-flex align-items-center gap-3">
                                <div className="p-3 rounded-4" style={{
                                    background: 'rgba(0, 255, 136, 0.15)',
                                    border: '1px solid rgba(0, 255, 136, 0.3)',
                                    backdropFilter: 'blur(10px)'
                                }}>
                                    <Shield size={28} style={{color: '#00ff88'}} />
                                </div>
                                <div>
                                    <h5 className="fw-bold mb-1" style={{color: '#ffffff'}}>Seguro incluido</h5>
                                    <p className="mb-0" style={{color: 'rgba(255, 255, 255, 0.8)'}}>Cobertura total</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-sm-6">
                            <div className="d-flex align-items-center gap-3">
                                <div className="p-3 rounded-4" style={{
                                    background: 'rgba(0, 255, 136, 0.15)',
                                    border: '1px solid rgba(0, 255, 136, 0.3)',
                                    backdropFilter: 'blur(10px)'
                                }}>
                                    <Clock size={28} style={{color: '#00ff88'}} />
                                </div>
                                <div>
                                    <h5 className="fw-bold mb-1" style={{color: '#ffffff'}}>Entrega puntual</h5>
                                    <p className="mb-0" style={{color: 'rgba(255, 255, 255, 0.8)'}}>99% cumplimiento</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-sm-6">
                            <div className="d-flex align-items-center gap-3">
                                <div className="p-3 rounded-4" style={{
                                    background: 'rgba(0, 255, 136, 0.15)',
                                    border: '1px solid rgba(0, 255, 136, 0.3)',
                                    backdropFilter: 'blur(10px)'
                                }}>
                                    <MapPin size={28} style={{color: '#00ff88'}} />
                                </div>
                                <div>
                                    <h5 className="fw-bold mb-1" style={{color: '#ffffff'}}>GPS en vivo</h5>
                                    <p className="mb-0" style={{color: 'rgba(255, 255, 255, 0.8)'}}>Rastreo 24/7</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Botones blancos Cactus Jack */}
                    <div className="d-flex gap-3 flex-wrap">
                        <a href="#contacto" className="btn px-5 py-3 fw-bold cactus-btn" style={{
                            background: 'rgba(255, 255, 255, 0.95)',
                            color: '#1e1e2e',
                            border: 'none',
                            fontFamily: "'Orbitron', monospace",
                            fontSize: '1.1rem',
                            textTransform: 'uppercase',
                            letterSpacing: '2px',
                            borderRadius: '50px',
                            backdropFilter: 'blur(10px)',
                            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)',
                            position: 'relative',
                            overflow: 'hidden',
                            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.background = '#00ff88';
                            e.target.style.color = 'white';
                            e.target.style.transform = 'translateY(-8px)';
                            e.target.style.boxShadow = '0 20px 50px rgba(0, 255, 136, 0.6)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = 'rgba(255, 255, 255, 0.95)';
                            e.target.style.color = '#1e1e2e';
                            e.target.style.transform = 'translateY(0)';
                            e.target.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.4)';
                        }}>
                            Cotizar ahora
                        </a>
                        <a href="#servicios" className="btn px-5 py-3 fw-bold cactus-btn" style={{
                            background: 'rgba(255, 255, 255, 0.95)',
                            color: '#1e1e2e',
                            border: 'none',
                            fontFamily: "'Orbitron', monospace",
                            fontSize: '1.1rem',
                            textTransform: 'uppercase',
                            letterSpacing: '2px',
                            borderRadius: '50px',
                            backdropFilter: 'blur(10px)',
                            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)',
                            position: 'relative',
                            overflow: 'hidden',
                            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.background = '#00ff88';
                            e.target.style.color = 'white';
                            e.target.style.transform = 'translateY(-8px)';
                            e.target.style.boxShadow = '0 20px 50px rgba(0, 255, 136, 0.6)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = 'rgba(255, 255, 255, 0.95)';
                            e.target.style.color = '#1e1e2e';
                            e.target.style.transform = 'translateY(0)';
                            e.target.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.4)';
                        }}>
                            Conocer más
                        </a>
                    </div>
                </div>
            </div>

            {/* Columna derecha - Imagen con estadísticas */}
            <div className="col-lg-6">
                <div className="position-relative">
                    <img
                        src="img/semi-truck-highway-sunset.jpg"
                        alt="Camión ACME"
                        className="img-fluid rounded-4 shadow-lg"
                        style={{
                            filter: 'drop-shadow(0 20px 40px rgba(0, 255, 136, 0.3))',
                            animation: 'heroFloat 6s ease-in-out infinite'
                        }}
                    />

                    {/* Tarjeta flotante glassmorphism */}
                    <div className="position-absolute bottom-0 start-0 p-4 rounded-4 shadow-lg m-4" 
                         style={{ 
                            maxWidth: '250px',
                            background: 'rgba(255, 255, 255, 0.1)',
                            backdropFilter: 'blur(20px)',
                            border: '1px solid rgba(0, 255, 136, 0.3)'
                        }}>
                        <div className="d-flex align-items-center gap-3">
                            <div>
                                <h2 className="display-6 fw-bold mb-0" style={{color: '#00ff88', fontFamily: "'Orbitron', monospace"}}>+15</h2>
                                <p className="mb-0" style={{color: 'rgba(255, 255, 255, 0.9)'}}>Años de experiencia</p>
                            </div>
                            <div className="vr" style={{ height: '50px', background: 'rgba(0, 255, 136, 0.3)' }}></div>
                            <div>
                                <h2 className="display-6 fw-bold mb-0" style={{color: '#00ff88', fontFamily: "'Orbitron', monospace"}}>5k</h2>
                                <p className="mb-0" style={{color: 'rgba(255, 255, 255, 0.9)'}}>Clientes satisfechos</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <style jsx>{`
        @keyframes heroGlow {
            0% { opacity: 0.7; transform: scale(1); }
            100% { opacity: 1; transform: scale(1.1); }
        }
        @keyframes titleGlow {
            0% { filter: drop-shadow(0 0 20px rgba(0, 255, 136, 0.5)); }
            100% { filter: drop-shadow(0 0 40px rgba(0, 255, 136, 0.9)); }
        }
        @keyframes heroFloat {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(1deg); }
        }
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Orbitron:wght@400;700;900&display=swap');
    `}</style>
</section>


    </>
  )
}

export default Hero 