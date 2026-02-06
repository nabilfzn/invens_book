import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: '#fff', borderTop: '1px solid #eaeaea', paddingTop: '60px', paddingBottom: '30px' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', marginBottom: '60px' }}>
                    {/* Brand Column */}
                    <div style={{ maxWidth: '300px' }}>
                        <div style={{
                            fontWeight: '800',
                            fontSize: '24px',
                            color: 'var(--accent-purple)',
                            letterSpacing: '-1px',
                            marginBottom: '20px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                        }}>
                            <div style={{ width: '12px', height: '12px', background: 'var(--accent-purple)', borderRadius: '50%' }}></div>
                            PT INVENS
                        </div>
                        <p style={{ color: '#666', fontSize: '14px', lineHeight: '1.6', marginBottom: '24px' }}>
                            Penyedia layanan instalasi dashcam profesional dan terpercaya di Indonesia. Keamanan perjalanan Anda adalah prioritas kami.
                        </p>
                        <div style={{ display: 'flex', gap: '16px' }}>
                            {[Facebook, Instagram, Twitter].map((Icon, i) => (
                                <a key={i} href="#" style={{
                                    color: '#999',
                                    transition: 'color 0.2s',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    width: '36px',
                                    height: '36px',
                                    borderRadius: '50%',
                                    backgroundColor: '#f5f5f5'
                                }}
                                    onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--accent-purple)'; e.currentTarget.style.backgroundColor = '#f3e8ff'; }}
                                    onMouseLeave={(e) => { e.currentTarget.style.color = '#999'; e.currentTarget.style.backgroundColor = '#f5f5f5'; }}
                                >
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links Column */}
                    <div>
                        <h4 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '20px', color: '#111' }}>Layanan</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                            {['Instalasi Dashcam', 'Kamera Mundur', 'Sensor Parkir', 'Maintenance'].map((item, i) => (
                                <li key={i} style={{ marginBottom: '12px' }}>
                                    <a href="#" style={{ color: '#666', textDecoration: 'none', fontSize: '14px', transition: 'color 0.2s' }}
                                        onMouseEnter={(e) => e.target.style.color = 'var(--accent-purple)'}
                                        onMouseLeave={(e) => e.target.style.color = '#666'}
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Column */}
                    <div>
                        <h4 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '20px', color: '#111' }}>Perusahaan</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                            {['Tentang Kami', 'Karir', 'Blog', 'Syarat & Ketentuan'].map((item, i) => (
                                <li key={i} style={{ marginBottom: '12px' }}>
                                    <a href="#" style={{ color: '#666', textDecoration: 'none', fontSize: '14px', transition: 'color 0.2s' }}
                                        onMouseEnter={(e) => e.target.style.color = 'var(--accent-purple)'}
                                        onMouseLeave={(e) => e.target.style.color = '#666'}
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div>
                        <h4 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '20px', color: '#111' }}>Hubungi Kami</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                            <li style={{ marginBottom: '16px', display: 'flex', gap: '12px', alignItems: 'flex-start', fontSize: '14px', color: '#666' }}>
                                <MapPin size={18} style={{ color: 'var(--accent-purple)', flexShrink: 0 }} />
                                <span>Jl. Radio Dalam Raya No. 12A, Jakarta Selatan</span>
                            </li>
                            <li style={{ marginBottom: '16px', display: 'flex', gap: '12px', alignItems: 'center', fontSize: '14px', color: '#666' }}>
                                <Phone size={18} style={{ color: 'var(--accent-purple)', flexShrink: 0 }} />
                                <span>+62 21 5555 8888</span>
                            </li>
                            <li style={{ marginBottom: '16px', display: 'flex', gap: '12px', alignItems: 'center', fontSize: '14px', color: '#666' }}>
                                <Mail size={18} style={{ color: 'var(--accent-purple)', flexShrink: 0 }} />
                                <span>support@invens.co.id</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div style={{
                    borderTop: '1px solid #f0f0f0',
                    paddingTop: '30px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '20px'
                }}>
                    <p style={{ color: '#999', fontSize: '13px' }}>&copy; 2026 PT Invens. All rights reserved.</p>
                    <div style={{ display: 'flex', gap: '20px' }}>
                        <a href="#" style={{ color: '#999', fontSize: '13px', textDecoration: 'none' }}>Privacy Policy</a>
                        <a href="#" style={{ color: '#999', fontSize: '13px', textDecoration: 'none' }}>Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
