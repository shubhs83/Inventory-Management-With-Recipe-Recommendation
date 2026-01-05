import React, { useState, useEffect } from 'react';
import { Container, Card, Form, Button, Alert, Row, Col, Badge, Table } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import Select from 'react-select';
import { toast, ToastContainer } from 'react-toastify';
import axios from 'axios';
import LoadingSpinner from '../common/LoadingSpinner';

const LetsUse = () => {
  const [vegetables, setVegetables] = useState([]);
  const [selectedVegetable, setSelectedVegetable] = useState(null);
  const [weightUsed, setWeightUsed] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchVegetables();
  }, []);

  const fetchVegetables = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:8080/api/vegetables/available');
      setVegetables(response.data);
    } catch (err) {
      setError('Failed to load vegetables');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const vegetableOptions = vegetables.map(veg => ({
    value: veg.id,
    label: `${veg.name} (${veg.weight} ${veg.unit} available)`,
    vegetable: veg
  }));

  const handleUseVegetable = async (e) => {
    e.preventDefault();

    if (!selectedVegetable) {
      toast.error('Please select a vegetable');
      return;
    }

    if (!weightUsed || parseFloat(weightUsed) <= 0) {
      toast.error('Please enter valid weight');
      return;
    }

    const weight = parseFloat(weightUsed);
    const available = selectedVegetable.vegetable.weight;

    if (weight > available) {
      toast.error(`Not enough quantity! Available: ${available} ${selectedVegetable.vegetable.unit}`);
      return;
    }

    try {
      setSubmitting(true);
      const response = await axios.put(
        `http://localhost:8080/api/vegetables/use/${selectedVegetable.value}`,
        { vegetableId: selectedVegetable.value, weightUsed: weight }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        
        // Reset form
        setSelectedVegetable(null);
        setWeightUsed('');
        
        // Refresh list
        fetchVegetables();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update vegetable');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSelectedVegetable(null);
    setWeightUsed('');
  };

  if (loading) {
    return <LoadingSpinner message="Loading vegetables..." />;
  }

  return (
    <Container className="py-4">
      <ToastContainer position="top-right" autoClose={3000} />

      <Card className="shadow-lg">
        <Card.Header className="bg-secondary text-white">
          <h4 className="mb-0">🛒 Let's Use - Update Vegetable Quantity</h4>
          <small>Reduce vegetable weight after cooking</small>
        </Card.Header>

        <Card.Body>
          {/* Info Alert */}
          <Alert variant="info" className="mb-4">
            <div className="d-flex align-items-center">
              <span className="fs-3 me-3">ℹ️</span>
              <div>
                <strong>How it works:</strong> Select a vegetable and enter how much you used. 
                The weight will be automatically updated in your inventory.
              </div>
            </div>
          </Alert>

          {error && (
            <Alert variant="danger" dismissible onClose={() => setError(null)}>
              {error}
            </Alert>
          )}

          {vegetables.length === 0 ? (
            <Alert variant="warning" className="text-center py-5">
              <h5>No vegetables available!</h5>
              <p>Add some vegetables first.</p>
              <Button variant="success" onClick={() => navigate('/vegetables')}>
                Add Vegetables
              </Button>
            </Alert>
          ) : (
            <>
              {/* Form */}
              <Card className="mb-4 border-secondary">
                <Card.Body>
                  <Form onSubmit={handleUseVegetable}>
                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label className="fw-bold">
                            Select Vegetable <span className="text-danger">*</span>
                          </Form.Label>
                          <Select
                            options={vegetableOptions}
                            value={selectedVegetable}
                            onChange={setSelectedVegetable}
                            placeholder="Search and select vegetable..."
                            isSearchable
                            isClearable
                            className="react-select-container"
                            classNamePrefix="react-select"
                          />
                        </Form.Group>
                      </Col>

                      <Col md={4}>
                        <Form.Group className="mb-3">
                          <Form.Label className="fw-bold">
                            Weight Used <span className="text-danger">*</span>
                          </Form.Label>
                          <Form.Control
                            type="number"
                            step="0.01"
                            value={weightUsed}
                            onChange={(e) => setWeightUsed(e.target.value)}
                            placeholder="0.00"
                            disabled={!selectedVegetable}
                          />
                          {selectedVegetable && (
                            <Form.Text className="text-muted">
                              Max: {selectedVegetable.vegetable.weight} {selectedVegetable.vegetable.unit}
                            </Form.Text>
                          )}
                        </Form.Group>
                      </Col>

                      <Col md={2} className="d-flex align-items-end">
                        <Button
                          type="submit"
                          variant="secondary"
                          className="w-100 mb-3"
                          disabled={!selectedVegetable || !weightUsed || submitting}
                        >
                          {submitting ? 'Using...' : '✓ Use'}
                        </Button>
                      </Col>
                    </Row>

                    {selectedVegetable && (
                      <Alert variant="secondary" className="mb-0">
                        <strong>Selected:</strong> {selectedVegetable.vegetable.name}
                        <br />
                        <small>
                          Available: {selectedVegetable.vegetable.weight} {selectedVegetable.vegetable.unit} | 
                          Use Before: {new Date(selectedVegetable.vegetable.useBeforeDate).toLocaleDateString('en-IN')}
                        </small>
                      </Alert>
                    )}
                  </Form>
                </Card.Body>
              </Card>

              {/* Available Vegetables Table */}
              <Card>
                <Card.Header className="bg-light">
                  <h6 className="mb-0">📦 Available Vegetables ({vegetables.length})</h6>
                </Card.Header>
                <Card.Body>
                  <div className="table-responsive">
                    <Table striped hover>
                      <thead>
                        <tr>
                          <th>#</th>
                          <th>Vegetable</th>
                          <th>Available Weight</th>
                          <th>Unit</th>
                          <th>Use Before</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {vegetables.map((veg, index) => (
                          <tr key={veg.id}>
                            <td>{index + 1}</td>
                            <td className="fw-bold">{veg.name}</td>
                            <td>{veg.weight}</td>
                            <td>{veg.unit}</td>
                            <td>{new Date(veg.useBeforeDate).toLocaleDateString('en-IN')}</td>
                            <td>
                              <Button
                                size="sm"
                                variant="outline-secondary"
                                onClick={() => {
                                  const option = vegetableOptions.find(opt => opt.value === veg.id);
                                  setSelectedVegetable(option);
                                }}
                              >
                                Select
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </div>
                </Card.Body>
              </Card>
            </>
          )}

          {/* Bottom Actions */}
          <div className="mt-4 d-flex justify-content-between">
            <Button variant="outline-secondary" onClick={() => navigate('/')}>
              ← Back to Dashboard
            </Button>
            {vegetables.length > 0 && (
              <Button variant="outline-danger" onClick={handleReset}>
                Reset Form
              </Button>
            )}
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default LetsUse;