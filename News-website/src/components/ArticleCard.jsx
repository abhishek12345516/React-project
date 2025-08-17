import React from 'react';
import { Card } from 'react-bootstrap';

export default function ArticleCard({ article }) {
  return (
    <Card className="h-100 shadow-sm">
      <Card.Img variant="top" src={article.image} alt={article.title} style={{ height: '200px', objectFit: 'cover' }} />
      <Card.Body>
        <Card.Title>{article.title}</Card.Title>
        <Card.Text className="text-muted small">{article.excerpt}</Card.Text>
      </Card.Body>
      <Card.Footer>
        <small className="text-muted">By {article.author} | {article.date}</small>
      </Card.Footer>
    </Card>
  );
}