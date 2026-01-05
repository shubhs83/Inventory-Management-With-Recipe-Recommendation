import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const menuItems = [
    {
      title: 'Inside the Freeze',
      description: 'Add, Update, Delete Vegetables',
      link: '/vegetables',
      color: 'primary',
      icon: '🥬'
    },
    {
      title: 'View Vegetables',
      description: 'See all available vegetables',
      link: '/view-vegetables',
      color: 'info',
      icon: '👀'
    },
    {
      title: 'Choose Me',
      description: 'Recipe suggestions based on vegetable',
      link: '/choose-me',
      color: 'warning',
      icon: '📋'
    },
    {
      title: 'Auto Suggest',
      description: 'Meal recommendations for different dishes',
      link: '/auto-suggest',
      color: 'success',
      icon: '✨'
    },
    {
      title: "Let's Use",
      description: 'Update vegetable quantities after use',
      link: '/lets-use',
      color: 'secondary',
      icon: '🛒'
    },
    {
      title: 'Spoiled Vegetables',
      description: 'View and remove expired vegetables',
      link: '/spoiled',
      color: 'danger',
      icon: '⚠️'
    }
  ];

  return (
    <Container className="py-5">
      <div className="text-center mb-5">
        <h1 className="display-5 fw-bold text-success">May I Help You...Mom!</h1>
        <p className="lead text-muted">"Your kitchen, our innovation, your delight."</p>
        <p className="text-muted">Streamline your meal planning and reduce food waste</p>
      </div>

      <Row className="g-4">
        {menuItems.map((item, index) => (
          <Col key={index} lg={4} md={6}>
            <Card className={`h-100 border-${item.color} shadow-sm`}>
              <Card.Body className="text-center">
                <div className={`text-${item.color} mb-3`} style={{ fontSize: '3rem' }}>
                  {item.icon}
                </div>
                <Card.Title>{item.title}</Card.Title>
                <Card.Text className="text-muted">{item.description}</Card.Text>
                <Button
                  as={Link}
                  to={item.link}
                  variant={item.color}
                  className="w-100"
                >
                  Open
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <div className="text-center mt-5 pt-4 border-top">
        <h4 className="mb-3">Let's try it Today</h4>
        <p className="text-muted mb-4">
          Start by managing your vegetables in the freezer section
        </p>
        <Button as={Link} to="/vegetables" variant="success" size="lg">
          Get Started
        </Button>
      </div>
    </Container>
  );
};

export default Dashboard;