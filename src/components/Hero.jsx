import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const Hero = () => {
    return (
        <section className="hero-wrapper" style={{
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: '#000',
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center'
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
                width: '100%',
                maxWidth: '650px'
            }}>
                <h1 style={{
                    marginBottom: '24px',
                    lineHeight: '1.1',
                    letterSpacing: '-2px',
                    fontWeight: '800'
                }}>
                    Pemasangan <span style={{ color: 'var(--accent-purple)' }}>Dashcam</span><br />
                    Standar <span style={{ color: 'var(--accent-purple)' }}>Profesional</span>
                </h1>
                <p style={{
                    color: '#4B5563',
                    marginBottom: '48px',
                    maxWidth: '540px',
                    lineHeight: '1.6'
                }}>
                    Amankan perjalanan Anda dengan instalasi kelistrikan yang rapi dan terjamin. Tanpa antre, cukup pilih waktu yang sesuai untuk Anda.
                </p>

                <div className="hero-actions" style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
                    <button
                        className="btn-primary"
                        onClick={() => {
                            const element = document.getElementById('reservation');
                            if (element) {
                                element.scrollIntoView({ behavior: 'smooth' });
                            }
                        }}
                        style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingLeft: '40px', paddingRight: '40px', width: 'fit-content' }}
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
