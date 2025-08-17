import React, { useState } from 'react';
import { Badge, Modal, Spinner } from 'react-bootstrap';
import axios from 'axios';

export default function Categories() {
  const categories = [
    "Politics", "Technology", "Sports", "Maharashtra", "Tamil Nadu", "West Bengal", "Delhi", "Punjab", "Kerala", "Gujarat", "Rajasthan", "Himachal Pradesh"
  ];

  const [newsData, setNewsData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");

  const fetchNews = async (category) => {
    try {
      setLoading(true);
      setSelectedCategory(category);
      setShowModal(true);
      const response = await axios.get(`https://newsapi.org/v2/everything?q=${category}&apiKey=YOUR_API_KEY`);
      setNewsData(response.data.articles);
    } catch (error) {
      console.error("Error fetching news:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="categories">
      <h3 className="fw-semibold mb-3">Categories</h3>
      <div className="d-flex flex-wrap gap-2">
        {categories.map((cat, index) => (
          <Badge
            key={index}
            bg="info"
            text="dark"
            className="p-2"
            style={{ cursor: 'pointer' }}
            onClick={() => fetchNews(cat)}
          >
            {cat}
          </Badge>
        ))}
      </div>

      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{selectedCategory} News</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {loading ? (
            <div className="text-center py-5">
              <Spinner animation="border" variant="primary" />
            </div>
          ) : newsData.length > 0 ? (
            <ul className="list-group">
              {newsData.map((news, i) => (
                <li key={i} className="list-group-item">
                  <a href={news.url} target="_blank" rel="noopener noreferrer">{news.title}</a>
                </li>
              ))}
            </ul>
          ) : (
            <p>No news found for this category.</p>
          )}
        </Modal.Body>
      </Modal>
    </section>
  );
}
