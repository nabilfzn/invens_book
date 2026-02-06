import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const Hero = () => {
    return (
        <section className="hero-wrapper" style={{
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: '#000'
        }}>
            {/* Background with advanced gradient overlay */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundImage: 'url("https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=2000")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: 0.6
            }}></div>
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'linear-gradient(to right, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.7) 50%, rgba(255,255,255,0) 100%)',
                zIndex: 1
            }}></div>

            <div className="hero-content container fade-in" style={{
                position: 'relative',
                zIndex: 2,
                padding: '181px 0',
                textAlign: 'left'
            }}>
                <h1 style={{
                    fontSize: '4.5rem',
                    marginBottom: '24px',
                    lineHeight: '1.1',
                    letterSpacing: '-2px'
                }}>
                    Pemasangan <span style={{ color: 'var(--accent-purple)' }}>Dashcam</span><br />
                    Standar <span style={{ color: 'var(--accent-purple)' }}>Profesional</span>
                </h1>
                <p style={{
                    fontSize: '1.25rem',
                    color: '#4B5563',
                    marginBottom: '48px',
                    maxWidth: '540px',
                    lineHeight: '1.6'
                }}>
                    Amankan perjalanan Anda dengan instalasi kelistrikan yang rapi dan terjamin. Tanpa antre, cukup pilih waktu yang sesuai untuk Anda.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '16px' }}>
                    <button
                        className="btn-primary"
                        onClick={() => document.getElementById('reservation').scrollIntoView({ behavior: 'smooth' })}
                        style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingLeft: '40px', paddingRight: '40px' }}
                    >
                        BUAT RESERVASI SEKARANG
                        <ArrowUpRight size={20} />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
