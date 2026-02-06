import React from 'react';
import { ShieldCheck, Wrench, Clock } from 'lucide-react';

const Benefits = () => {
    const benefits = [
        {
            icon: <ShieldCheck size={32} color="var(--accent-purple)" />,
            title: "Teknisi Bersertifikat",
            desc: "Instalasi dilakukan oleh teknisi ahli untuk menjamin keamanan sistem kelistrikan mobil Anda."
        },
        {
            icon: <Wrench size={32} color="var(--accent-purple)" />,
            title: "Pemasangan Rapi",
            desc: "Kabel kamera tertata rapi (hidden wiring) tanpa merusak atau mengubah estetika interior."
        },
        {
            icon: <Clock size={32} color="var(--accent-purple)" />,
            title: "Jadwal Terjamin",
            desc: "Slot waktu yang pasti memastikan Anda tidak perlu menunggu antrean panjang di lokasi."
        }
    ];

    return (
        <section className="section-padding" style={{ backgroundColor: 'white', position: 'relative' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <span style={{ fontSize: '14px', letterSpacing: '2px', fontWeight: 'bold', color: 'var(--accent-purple)', textTransform: 'uppercase' }}>Kenapa Kami?</span>
                    <h2 style={{ fontSize: '36px', marginTop: '12px' }}>Kualitas Standar Dealer Resmi</h2>
                </div>
                <div className="benefits-grid">
                    {benefits.map((item, i) => (
                        <div key={i} className="card" style={{
                            textAlign: 'left',
                            padding: '40px 32px',
                            background: '#fff',
                            border: '1px solid #f3f3f3',
                        }}>
                            <div style={{
                                marginBottom: '24px',
                                background: 'var(--accent-bg)',
                                width: '64px',
                                height: '64px',
                                borderRadius: '16px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                {item.icon}
                            </div>
                            <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: 'var(--text-dark)', marginBottom: '12px' }}>{item.title}</h3>
                            <p style={{ fontSize: '15px', color: '#666', lineHeight: '1.6' }}>{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Benefits;
