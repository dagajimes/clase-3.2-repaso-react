

import React, { useState } from 'react'

import { Truck, Gauge, Weight, Fuel, Users, Calendar } from 'lucide-react';


 

const Flota = () => {

    const vehiculos = [
        {
            nombre: 'Turbo 3000',
            tipo: 'Camión 3/4',
            capacidad: '3.5 toneladas',
            imagen: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            año: 2023,
            consumo: '35 L/100km',
            transmision: 'Manual 6 vel',
            disponible: true
        },
        {
            nombre: 'Turbo 3000',
            tipo: 'Camión 3/4',
            capacidad: '3.5 toneladas',
            imagen: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            año: 2023,
            consumo: '35 L/100km',
            transmision: 'Manual 6 vel',
            disponible: true
        },
        {
            nombre: 'Turbo 3000',
            tipo: 'Camión 3/4',
            capacidad: '3.5 toneladas',
            imagen: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            año: 2023,
            consumo: '35 L/100km',
            transmision: 'Manual 6 vel',
            disponible: true
        },
        {
            nombre: 'Turbo 3000',
            tipo: 'Camión 3/4',
            capacidad: '3.5 toneladas',
            imagen: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            año: 2023,
            consumo: '35 L/100km',
            transmision: 'Manual 6 vel',
            disponible: true
        },
        {
            nombre: 'Turbo 3000',
            tipo: 'Camión 3/4',
            capacidad: '3.5 toneladas',
            imagen: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            año: 2023,
            consumo: '35 L/100km',
            transmision: 'Manual 6 vel',
            disponible: true
        },
        {
            nombre: 'CargoMaster',
            tipo: 'Camión 3/4',
            capacidad: '5 toneladas',
            imagen: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            año: 2024,
            consumo: '40 L/100km',
            transmision: 'Manual 8 vel',
            disponible: true
        },
        {
            nombre: 'FrigoPlus',
            tipo: 'Refrigerado',
            capacidad: '4 toneladas',
            imagen: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            año: 2023,
            consumo: '45 L/100km',
            transmision: 'Manual 6 vel',
            disponible: false
        },
        {
            nombre: 'MegaTrailer',
            tipo: 'Trailer',
            capacidad: '15 toneladas',
            imagen: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            año: 2024,
            consumo: '50 L/100km',
            transmision: 'Manual 12 vel',
            disponible: true
        }
    ];
  return (
    <>
    <section className="py-5 position-relative overflow-hidden" 
        style={{
            background: 'linear-gradient(135deg, #1e1e2e 0%, #2d1b14 50%, #0f1419 100%)'
        }}>
    {/* Overlay glow verde neón */}
    <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'radial-gradient(circle at 30% 20%, rgba(0, 255, 136, 0.1) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(0, 255, 136, 0.08) 0%, transparent 50%)',
        zIndex: 1
    }} />
    
    <hr className='my-5 border-secondary border-opacity-25' />
    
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
                🌵 NUESTRA FLOTA
            </span>
            <h2 className="display-4 fw-bold mb-3" style={{
                color: '#ffffff',
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 'clamp(2.5rem, 6vw, 4rem)',
                fontWeight: '900',
                letterSpacing: '4px',
                textTransform: 'uppercase',
                background: 'linear-gradient(135deg, #ffffff 0%, #00ff88 50%, #ffffff 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textShadow: '0 0 30px rgba(0, 255, 136, 0.5)'
            }}>
                Vehículos modernos y equipados
            </h2>
            <p className="lead text-center mx-auto" style={{ 
                maxWidth: '700px',
                color: 'rgba(255, 255, 255, 0.85)',
                fontFamily: "'Orbitron', monospace",
                fontWeight: '700',
                fontSize: '1.2rem',
                letterSpacing: '1px'
            }}>
                Contamos con una flota renovada y equipada con la última tecnología para garantizar la seguridad de tu carga
            </p>
        </div>

        <div className="row g-4">
            {vehiculos.map((vehiculo, index) => (
                <div className="col-md-6 col-lg-3" key={index}>
                    <div className="card h-100 border-0 cactus-card position-relative overflow-hidden">
                        <div className="position-relative">
                            <img src={vehiculo.imagen} alt={vehiculo.nombre} 
                                 className="card-img-top" 
                                 style={{ 
                                    height: '200px', 
                                    objectFit: 'cover',
                                    borderRadius: '20px 20px 0 0',
                                    filter: 'brightness(0.8) contrast(1.1)'
                                }} />
                            <span className={`position-absolute top-0 end-0 m-3 px-3 py-2 fw-semibold rounded-pill cactus-badge ${
                                vehiculo.disponible ? '' : 'bg-opacity-75'
                            }`} style={{
                                background: vehiculo.disponible ? 'rgba(0, 255, 136, 0.2)' : 'rgba(128, 128, 128, 0.2)',
                                color: vehiculo.disponible ? '#00ff88' : '#a0a0a0',
                                border: vehiculo.disponible ? '2px solid rgba(0, 255, 136, 0.5)' : '2px solid rgba(128, 128, 128, 0.3)',
                                backdropFilter: 'blur(10px)',
                                fontFamily: "'Orbitron', monospace"
                            }}>
                                {vehiculo.disponible ? 'Disponible' : 'En ruta'}
                            </span>
                        </div>
                        <div className="card-body p-4" style={{
                            background: 'rgba(255, 255, 255, 0.05)',
                            backdropFilter: 'blur(15px)',
                            border: '1px solid rgba(0, 255, 136, 0.2)',
                            color: '#000000'
                        }}>
                            <h3 className="h5 fw-bold mb-2" style={{
                                fontFamily: "'Orbitron', monospace",
                                fontWeight: '900',
                                color: '#000000',
                                letterSpacing: '0.5px'
                            }}>
                                {vehiculo.nombre}
                            </h3>
                            <p className="mb-3 small" style={{
                                color: 'rgba(0, 0, 0, 0.8)',
                                fontFamily: "'Orbitron', monospace",
                                fontWeight: '600'
                            }}>
                                {vehiculo.tipo}
                            </p>

                            <div className="d-flex flex-wrap gap-2 mb-3">
                                <span className="badge px-3 py-1 fw-semibold rounded-pill" style={{
                                    background: 'rgba(0, 255, 136, 0.15)',
                                    color: '#00ff88',
                                    border: '1px solid rgba(0, 255, 136, 0.3)',
                                    backdropFilter: 'blur(10px)',
                                    fontFamily: "'Orbitron', monospace",
                                    fontSize: '0.85rem'
                                }}>
                                    <Weight size={12} style={{marginRight: '0.25rem'}} /> {vehiculo.capacidad}
                                </span>
                                <span className="badge px-3 py-1 fw-semibold rounded-pill" style={{
                                    background: 'rgba(0, 255, 136, 0.15)',
                                    color: '#00ff88',
                                    border: '1px solid rgba(0, 255, 136, 0.3)',
                                    backdropFilter: 'blur(10px)',
                                    fontFamily: "'Orbitron', monospace",
                                    fontSize: '0.85rem'
                                }}>
                                    <Calendar size={12} style={{marginRight: '0.25rem'}} /> {vehiculo.año}
                                </span>
                                <span className="badge px-3 py-1 fw-semibold rounded-pill" style={{
                                    background: 'rgba(0, 255, 136, 0.15)',
                                    color: '#00ff88',
                                    border: '1px solid rgba(0, 255, 136, 0.3)',
                                    backdropFilter: 'blur(10px)',
                                    fontFamily: "'Orbitron', monospace",
                                    fontSize: '0.85rem'
                                }}>
                                    <Gauge size={12} style={{marginRight: '0.25rem'}} /> {vehiculo.consumo}
                                </span>
                            </div>

                            <hr className='my-3 border-secondary border-opacity-25' />

                            <div className="d-flex justify-content-between align-items-center">
                                <small className="" style={{
                                    color: 'rgba(255, 255, 255, 0.7)',
                                    fontFamily: "'Orbitron', monospace"
                                }}>
                                    <Users size={14} style={{marginRight: '0.25rem', color: 'rgba(255, 255, 255, 0.7)'}} />
                                    2 operadores
                                </small>
                                <button className="btn cactus-btn px-4 py-2 fw-bold" style={{
                                    background: 'rgba(255, 255, 255, 0.95)',
                                    color: '#1e1e2e',
                                    border: 'none',
                                    fontFamily: "'Orbitron', monospace",
                                    fontSize: '0.9rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '1px',
                                    borderRadius: '25px',
                                    backdropFilter: 'blur(10px)',
                                    boxShadow: '0 5px 20px rgba(0, 0, 0, 0.3)',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.background = '#00ff88';
                                    e.target.style.color = 'white';
                                    e.target.style.transform = 'translateY(-3px)';
                                    e.target.style.boxShadow = '0 10px 30px rgba(0, 255, 136, 0.5)';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.background = 'rgba(255, 255, 255, 0.95)';
                                    e.target.style.color = '#1e1e2e';
                                    e.target.style.transform = 'translateY(0)';
                                    e.target.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
                                }}>
                                    Cotizar
                                </button>
                            </div>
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
        .cactus-card:nth-child(2) { animation-delay: 0.5s; }
        .cactus-card:nth-child(3) { animation-delay: 1s; }
        .cactus-card:nth-child(4) { animation-delay: 1.5s; }
        .cactus-card:nth-child(5) { animation-delay: 2s; }
        .cactus-card:nth-child(6) { animation-delay: 2.5s; }
        .cactus-card:nth-child(7) { animation-delay: 0.2s; }
        .cactus-card:nth-child(8) { animation-delay: 0.7s; }

        .cactus-card:hover {
            transform: translateY(-12px) !important;
            box-shadow: 0 25px 50px rgba(0, 255, 136, 0.4) !important;
        }

        @keyframes cardFloat {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-8px); }
        }

        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Orbitron:wght@400;700;900&display=swap');
    `}</style>
</section>

    </>
  )
}


export default Flota