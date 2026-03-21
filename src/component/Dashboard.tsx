import React, { useEffect, useState } from "react";
import { Card, Col, Row, Spinner, Container, Button, Alert } from "react-bootstrap";
import ProductDetailModal from "./ProductDetailModal";
import HeaderNavbar from "./HeaderNavbar";
import FilterSection from "./FilterSection";
import { useAuth } from "./AuthContext";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

const Dashboard: React.FC = () => {
  const { isLoggedIn } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [showModal, setShowModal] = useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Extract unique categories from products
  const categories = Array.from(new Set(products.map(product => product.category)));

  useEffect(() => {
    if (isLoggedIn) {
      loadProducts();

    }
  }, [isLoggedIn]);

  const loadProducts = async () => {
    const stored = localStorage.getItem("products");
    try {
      setLoading(true);
      setError(null);

      const res = await fetch("https://fakestoreapi.com/products");

      if (!res.ok) throw new Error("Failed to fetch products");

      const data: Product[] = await res.json();

      localStorage.setItem("products", JSON.stringify(data));

      setProducts(data);
      setFilteredProducts(data);
    } catch {
      setError("Unable to load products");
    } finally {
      setLoading(false);
    }
    // }
    // if (stored) {
    //   const localData = JSON.parse(stored);
    //   setProducts(localData);
    //   setFilteredProducts(localData);
    //   setLoading(false);
    //   return;
    // }


  };
  // Search handler
  const handleSearch = (searchTerm: string) => {
    if (!searchTerm.trim()) {
      setFilteredProducts(products);
      return;
    }

    const filtered = products.filter(product =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredProducts(filtered);
  };

  // Category filter handler
  const handleCategoryChange = (category: string) => {
    if (category === 'all') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(product =>
        product.category.toLowerCase() === category.toLowerCase()
      );
      setFilteredProducts(filtered);
    }
  };

  // Refresh handler - resets filters and reloads data
  const handleRefresh = () => {
    loadProducts();
  };

  const handleImageClick = (product: Product) => {
    setSelectedProduct(product);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedProduct(null);
  };

  if (loading)
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ height: "50vh", margin: '100px 590px', color: 'white' }}
      >
        <div className="text-center">
          <Spinner animation="border" className="text-center" />
          <p>Loading products...</p>
        </div>
      </div>

    );

  if (error)
    return (
      <div className="d-flex justify-content-center mt-4">
        <Alert variant="danger" className="text-center">
          <p>{error}</p>
          <Button onClick={loadProducts}>Retry</Button>
        </Alert>
      </div>



    );
  const handleDeleteSuccess = (id: number) => {
    const updated = products.filter((item) => item.id !== id);

    setProducts(updated);
    setFilteredProducts(updated);
  };
  const handleUpdateSuccess = (updatedProduct: Product) => {
    const updated = products.map((item) =>
      item.id === updatedProduct.id ? updatedProduct : item
    );

    setProducts(updated);
    setFilteredProducts(updated);
  };
  return (
    <>
      <HeaderNavbar />

      {/* Filter Section with all props */}
      <FilterSection
        productCount={filteredProducts.length}
        onSearch={handleSearch}
        onCategoryChange={handleCategoryChange}
        onRefresh={handleRefresh}
        categories={categories}
      />

      {selectedProduct && (
        <ProductDetailModal
          showModal={showModal}
          product={selectedProduct}
          onClose={closeModal}
          onDeleteSuccess={handleDeleteSuccess}
          onUpdateSuccess={handleUpdateSuccess}

        />
      )}

      <Container className="mt-3">
        {/* Show filtered products or all products */}
        <Row xs={1} sm={2} md={3} lg={4} className="g-4">
          {filteredProducts.map((p) => (
            <Col key={p.id}>
              <Card className="h-100 product-card">
                <Card.Img
                  src={p.image}
                  className="p-3 product-image"
                  style={{ height: 220, objectFit: "contain", cursor: "pointer" }}
                  onClick={() => handleImageClick(p)}
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="product-title flex-grow-1">
                    {p.title}
                  </Card.Title>
                  <div className="mt-auto">
                    <p className="text-primary fw-bold h5 mb-2">${p.price}</p>
                    <p className="text-muted small text-uppercase">{p.category}</p>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Show message when no products match filters */}
        {filteredProducts.length === 0 && products.length > 0 && (
          <div className="text-center mt-5">
            <Alert variant="info">
              <Alert.Heading>No products found</Alert.Heading>
              <p>Try adjusting your search or filter criteria.</p>
            </Alert>
          </div>
        )}
      </Container>
    </>
  );
};

export default Dashboard;