import React, { useState, useEffect, useRef } from 'react';
import { products } from '../data/products';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProductCarousel = () => {
    const navigate = useNavigate();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [itemsToShow, setItemsToShow] = useState(3);
    const timeoutRef = useRef(null);

    // Limit to max 5 items as requested
    const displayProducts = products.slice(0, 5);
    const totalItems = displayProducts.length;

    // Responsive items count
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 640) setItemsToShow(1);
            else if (window.innerWidth < 1024) setItemsToShow(2);
            else setItemsToShow(3);
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        // Reset index if out of bounds (e.g. invalid resize state)
        if (currentIndex > totalItems - itemsToShow && totalItems >= itemsToShow) {
            setCurrentIndex(0);
        }
    }, [itemsToShow, totalItems]);

    // Auto scroll
    const resetTimeout = () => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
    };

    useEffect(() => {
        resetTimeout();
        timeoutRef.current = setTimeout(() => {
            nextSlide();
        }, 4000);

        return () => resetTimeout();
    }, [currentIndex, itemsToShow]);

    const maxIndex = Math.max(0, totalItems - itemsToShow);

    const nextSlide = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex >= maxIndex ? 0 : prevIndex + 1
        );
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? maxIndex : prevIndex - 1
        );
    };

    // Calculation:
    // Container width = (totalItems / itemsToShow) * 100 (%)
    // Shift = -(currentIndex * (100 / totalItems)) relative to sliding container width?
    // Wait. 
    // Container width is relative to Parent (Page Container). 
    // If totalItems=5, itemsToShow=3. Container is 5/3 = 166.6% of Parent.
    // Each item is 1/5 of Container = 20% of Container.
    // Parent Viewport shows 3 items. 3 items = 3 * 20% = 60% of Container.
    // No.
    // Parent Viewwidth = V.
    // Container Width = (5/3) * V.
    // Item Width = 1/5 of (5/3 * V) = 1/3 * V. (Correct, 1/3 of Viewport).
    // Start Position 0: translateX(0).
    // Position 1: Shift left by 1 item width. 
    // 1 Item width = 1/5 of Container. = 20% of Container.
    // So translateX should be -(currentIndex * (100 / totalItems)).

    const translateX = -(currentIndex * (100 / totalItems));

    return (
        <section className="section-padding" style={{ backgroundColor: '#fff', paddingBottom: '80px' }}>
            <div className="container" style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h2 style={{ fontWeight: '400', fontSize: '28px', color: '#333' }}>Featured Collection</h2>
            </div>

            <div className="container" style={{ position: 'relative', overflow: 'hidden', padding: '0 20px' }}>
                {/* Carousel Track */}
                <div style={{
                    display: 'flex',
                    transform: `translateX(${translateX}%)`,
                    transition: 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
                    width: `${(totalItems / itemsToShow) * 100}%`
                }}>
                    {displayProducts.map((product, idx) => (
                        <div
                            key={`${product.id}-${idx}`}
                            style={{
                                width: `${100 / totalItems}%`,
                                padding: '0 15px',
                                boxSizing: 'border-box'
                            }}
                        >
                            <div
                                onClick={() => navigate(`/products/${product.id}`)}
                                style={{ cursor: 'pointer', textAlign: 'center' }}
                            >
                                <div style={{
                                    marginBottom: '20px',
                                    borderRadius: '12px',
                                    overflow: 'hidden',
                                    backgroundColor: '#f9f9f9',
                                    aspectRatio: '4/3',
                                    position: 'relative'
                                }}>
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        style={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover',
                                            mixBlendMode: 'multiply'
                                        }}
                                    />
                                </div>
                                <h3 style={{ fontSize: '16px', fontWeight: '500', color: '#333', marginBottom: '5px' }}>
                                    {product.name}
                                </h3>
                                <p style={{ fontSize: '14px', color: '#888', fontWeight: '300' }}>
                                    {product.category}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Arrows */}
                <button
                    onClick={prevSlide}
                    style={{
                        position: 'absolute',
                        left: '0',
                        top: '50%',
                        transform: 'translateY(-100%)',
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#333',
                        padding: '10px',
                        zIndex: 10
                    }}
                >
                    <ChevronLeft size={32} />
                </button>

                <button
                    onClick={nextSlide}
                    style={{
                        position: 'absolute',
                        right: '0',
                        top: '50%',
                        transform: 'translateY(-100%)',
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#333',
                        padding: '10px',
                        zIndex: 10
                    }}
                >
                    <ChevronRight size={32} />
                </button>

                {/* Pagination Dots */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '40px' }}>
                    {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => setCurrentIndex(idx)}
                            style={{
                                width: '8px',
                                height: '8px',
                                borderRadius: '50%',
                                border: 'none',
                                backgroundColor: currentIndex === idx ? '#333' : '#ddd',
                                cursor: 'pointer',
                                transition: 'background-color 0.3s',
                                padding: 0
                            }}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductCarousel;
