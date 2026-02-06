import React, { useState, useEffect } from 'react';
import { products } from '../data/products';
import { Search, SlidersHorizontal, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Catalog = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [filteredProducts, setFilteredProducts] = useState(products);
    const navigate = useNavigate();

    const categories = ['All', ...new Set(products.map(p => p.category))];

    useEffect(() => {
        let result = products;

        if (selectedCategory !== 'All') {
            result = result.filter(p => p.category === selectedCategory);
        }

        if (searchTerm) {
            result = result.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
        }

        setFilteredProducts(result);
    }, [searchTerm, selectedCategory]);

    return (
        <div style={{ paddingTop: '80px', minHeight: '100vh', backgroundColor: '#fff' }}>
            <div className="container" style={{ padding: '40px 24px' }}>

                {/* Header Search Area - Simplified */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '40px', flexWrap: 'wrap', gap: '20px' }}>
                    <div>
                        <h1 style={{ fontSize: '28px', fontWeight: '500', color: '#333' }}>Katalog Produk</h1>
                        <p style={{ color: '#888', marginTop: '4px', fontWeight: '300' }}>Temukan dashcam terbaik untuk keamanan Anda.</p>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: '40px', alignItems: 'start' }} className="catalog-grid">

                    {/* Sidebar Filters - Cleaner */}
                    <div className="sidebar" style={{ backgroundColor: 'white', paddingRight: '20px' }}>
                        <div style={{ marginBottom: '32px' }}>
                            <h3 style={{ fontSize: '18px', fontWeight: '500', marginBottom: '16px', color: '#333' }}>Kategori</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                {categories.map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setSelectedCategory(cat)}
                                        style={{
                                            textAlign: 'left',
                                            padding: '8px 12px',
                                            borderRadius: '8px',
                                            backgroundColor: selectedCategory === cat ? '#f5f5f5' : 'transparent',
                                            color: selectedCategory === cat ? '#000' : '#666',
                                            fontWeight: selectedCategory === cat ? '500' : '400',
                                            transition: 'all 0.2s',
                                            border: 'none',
                                            fontSize: '14px'
                                        }}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Product Grid - Minimalist */}
                    <div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '30px' }}>
                            {filteredProducts.map(product => (
                                <div
                                    key={product.id}
                                    className="product-card"
                                    onClick={() => navigate(`/products/${product.id}`)}
                                    style={{
                                        backgroundColor: 'white',
                                        cursor: 'pointer',
                                        position: 'relative'
                                    }}
                                >
                                    {/* Image Area */}
                                    <div style={{
                                        height: '280px',
                                        position: 'relative',
                                        overflow: 'hidden',
                                        backgroundColor: '#f9f9f9',
                                        borderRadius: '12px',
                                        marginBottom: '16px'
                                    }}>
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        />
                                    </div>

                                    {/* Content Area */}
                                    <div>
                                        <div style={{
                                            fontSize: '12px',
                                            color: '#999',
                                            marginBottom: '4px',
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.5px'
                                        }}>
                                            {product.category}
                                        </div>
                                        <h3 style={{ fontSize: '16px', fontWeight: '500', color: '#222', marginBottom: '8px' }}>
                                            {product.name}
                                        </h3>
                                        <div style={{ fontSize: '16px', fontWeight: '400', color: '#444' }}>
                                            Rp {product.price.toLocaleString('id-ID')}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Styles for hover effects - Minimal */}
            <style>{`
                .product-card {
                    transition: opacity 0.3s ease;
                }
                .product-card:hover {
                    opacity: 0.8;
                }
                @media (max-width: 768px) {
                    .catalog-grid {
                        grid-template-columns: 1fr !important;
                    }
                    .sidebar {
                        display: none; 
                    }
                }
            `}</style>
        </div>
    );
};

export default Catalog;
