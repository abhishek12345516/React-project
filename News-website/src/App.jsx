import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/Navbar/';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import Categories from './components/Categories';
import ArticleCard from './components/ArticleCard';
import { sampleArticles } from './data/sampleArticles';

export default function App() {
  return (
    <div className="d-flex flex-column algin-center w-100">
      <Navbar />
      <HeroSection />
      <main className="flex-fill bg-light py-4">
        <div className="container">
          <Categories />
          {sampleArticles && sampleArticles.length > 0 ? (
            <div className="row mt-4">
              {sampleArticles.map(article => (
                <div key={article.id} className="col-12 col-md-6 col-lg-4 mb-4">
                  <ArticleCard article={article} />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-secondary text-center">No articles available. Please check your data source.</p>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
