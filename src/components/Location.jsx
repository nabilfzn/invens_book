import React from 'react';
import { MapPin, Phone, Copy, Box } from 'lucide-react';

const Location = () => {
    return (
        <section className="section-padding" style={{ backgroundColor: '#F9FAFB', color: 'white' }}>
            <div className="container">
                <h2 style={{ color: 'black', fontSize: '36px', marginBottom: '12px' }}>Outlet Resmi PT Invens</h2>
                <p style={{ color: '#888', marginBottom: '40px', maxWidth: '600px' }}>Temui teknisi profesional kami untuk konsultasi langsung atau pengerjaan yang telah Anda reservasi.</p>

                <div className="location-grid" style={{
                    backgroundColor: '#F9FAFB',
                    padding: '20px',
                    borderRadius: '32px'
                }}>
                    {/* Map Placeholder */}
                    <div style={{
                        height: '450px',
                        backgroundColor: '#F9FAFB',
                        borderRadius: '24px',
                        overflow: 'hidden'
                    }}>
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15863.67499615568!2d106.78657683955078!3d-6.2741549!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f1a2a4b8b8b3%3A0x40157ecf074d0!2sJakarta%20Selatan%2C%20City%20of%20Jakarta!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                        ></iframe>
                    </div>

                    {/* Outlet Info */}
                    <div style={{
                        backgroundColor: '#ffffffff',
                        color: '#333333ff',
                        borderRadius: '24px',
                        padding: '40px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                    }}>
                        <div style={{ backgroundColor: '#e6fffa', width: '50px', height: '50px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                            <MapPin color="#38b2ac" />
                        </div>
                        <h3 style={{ fontSize: '24px', marginBottom: '15px' }}>PT Invens Jakarta Selatan</h3>
                        <p style={{ color: '#666', fontSize: '14px', marginBottom: '30px' }}>
                            Jl. Radio Dalam Raya No. 12A, Gandaria Utara, Kec. Kby. Baru, Kota Jakarta Selatan, DKI Jakarta 12140
                        </p>

                        <button style={{
                            backgroundColor: '#eee',
                            padding: '12px',
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            marginBottom: '15px',
                            width: '100%',
                            fontWeight: 'bold'
                        }}>
                            <MapPin size={18} /> LIHAT DI MAPS
                        </button>

                        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '10px' }}>
                            <button style={{ backgroundColor: '#1a1a1a', color: 'white', padding: '12px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '12px' }}>
                                <Copy size={16} /> SALIN ALAMAT
                            </button>
                            <button style={{ backgroundColor: '#1a1a1a', color: 'white', padding: '12px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '12px' }}>
                                <Phone size={16} /> SALIN
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Location;
