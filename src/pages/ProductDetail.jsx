import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { ArrowLeft, Check, Smartphone, HardDrive, Video } from 'lucide-react';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const product = products.find(p => p.id === id);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!product) {
        return <div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>Produk tidak ditemukan</div>;
    }

    return (
        <div style={{ paddingTop: '80px', minHeight: '100vh', backgroundColor: '#fff' }}>
            {/* Breadcrumb & Navigation */}
            <div className="container" style={{ padding: '24px 0' }}>
                <button
                    onClick={() => navigate('/products')}
                    style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#666', background: 'none', fontWeight: '400', fontSize: '14px' }}
                >
                    <ArrowLeft size={16} /> Kembali ke Katalog
                </button>
            </div>

            {/* Product Hero - Clean Split */}
            <section className="container" style={{ marginBottom: '80px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 0.8fr)', gap: '60px' }} className="product-hero-grid">
                    <div style={{ backgroundColor: '#f5f5f5', borderRadius: '16px', overflow: 'hidden', height: '500px' }}>
                        <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <div style={{ fontSize: '14px', color: '#888', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px' }}>
                            {product.category}
                        </div>
                        <h1 style={{ fontSize: '36px', fontWeight: '400', color: '#222', marginBottom: '16px', lineHeight: '1.2' }}>{product.name}</h1>
                        <p style={{ fontSize: '16px', color: '#666', marginBottom: '32px', lineHeight: '1.6', fontWeight: '300' }}>{product.summary}</p>

                        <div style={{ fontSize: '24px', fontWeight: '500', color: '#222', marginBottom: '40px' }}>
                            Rp {product.price.toLocaleString('id-ID')}
                        </div>

                        {/* Admin Friendly List - Core Specs */}
                        <div style={{ marginBottom: '40px' }}>
                            <h3 style={{ fontSize: '16px', fontWeight: '500', marginBottom: '16px', color: '#333' }}>Spesifikasi Utama</h3>
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                {Object.entries(product.specs).map(([key, val]) => (
                                    <li key={key} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eee', padding: '12px 0', fontSize: '14px', color: '#555' }}>
                                        <span style={{ textTransform: 'capitalize' }}>{key}</span>
                                        <span style={{ fontWeight: '500', color: '#222' }}>{val}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Smart Features - Simplified List */}
            <section style={{ backgroundColor: '#fafafa', padding: '80px 0' }}>
                <div className="container">
                    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                        <h2 style={{ fontSize: '24px', textAlign: 'center', marginBottom: '40px', fontWeight: '400' }}>Fitur Keamanan</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px' }}>
                            {Object.entries(product.features).map(([key, val]) => (
                                <div key={key}>
                                    <h4 style={{ fontSize: '16px', fontWeight: '500', marginBottom: '8px', textTransform: 'capitalize' }}>
                                        {key.replace('_', ' ')}
                                    </h4>
                                    <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.6' }}>{val}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Installation & Box - Clean & Simple */}
            <section style={{ padding: '80px 0' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px' }} className="install-grid">

                        {/* Box Content */}
                        <div>
                            <h2 style={{ fontSize: '24px', marginBottom: '32px', fontWeight: '400' }}>Dalam Kemasan</h2>
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                {product.installation.box_content.map((item, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', color: '#555', fontSize: '15px' }}>
                                        <Check size={16} color="#333" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* App Info Clean */}
                        <div style={{ backgroundColor: '#f9f9f9', padding: '40px', borderRadius: '16px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                                <Smartphone size={24} color="#333" />
                                <h3 style={{ fontSize: '20px', fontWeight: '500' }}>Konektivitas Aplikasi</h3>
                            </div>
                            <p style={{ color: '#666', marginBottom: '24px', lineHeight: '1.6', fontSize: '14px' }}>
                                Dukungan penuh aplikasi <b>{product.installation.app_name}</b> untuk Android dan iOS.
                                Kapasitas memori {product.installation.memory}.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <style>{`
                @media (max-width: 768px) {
                    .product-hero-grid {
                        grid-template-columns: 1fr !important;
                    }
                    .install-grid {
                        grid-template-columns: 1fr !important;
                    }
                }
             `}</style>
        </div>
    );
};

export default ProductDetail;
