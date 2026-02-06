import React from 'react';
import Hero from '../components/Hero';
import Benefits from '../components/Benefits';
import ProductCarousel from '../components/ProductCarousel';
import BookingForm from '../components/BookingForm';
import Location from '../components/Location';

const Home = () => {
    return (
        <main>
            <section id="hero">
                <Hero />
            </section>
            <section id="benefits">
                <Benefits />
            </section>
            <section id="products">
                <ProductCarousel />
            </section>
            <section id="reservation">
                <BookingForm />
            </section>
            <section id="location">
                <Location />
            </section>
        </main>
    );
};

export default Home;
