import React from 'react';
import { Container } from 'react-bootstrap';

export default function HeroSection() {
  return (
    <section className="bg-dark text-white d-flex align-items-center" style={{ height: '300px', backgroundImage: "url('https://images.unsplash.com/photo-1522199710521-72d69614c702?auto=format&fit=crop&w=1350&q=80')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="bg-dark bg-opacity-50 w-100 py-5">
        <Container className="text-center">
          <h2 className="display-5 fw-bold">Stay Updated with the Latest News</h2>
          <p className="lead">Breaking headlines from around the country and beyond</p>
        </Container>
      </div>
    </section>
  );
}