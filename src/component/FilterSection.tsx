// components/FilterSection.tsx
import React, { useState } from 'react';
import { Row, Col, Form, Button, Dropdown } from 'react-bootstrap';
import { FaSearch, FaSync, FaFilter, FaBox } from 'react-icons/fa';
import '../styles/Filter.scss';

interface FilterSectionProps {
  productCount?: number;
  onSearch?: (searchTerm: string) => void;
  onCategoryChange?: (category: string) => void;
  onRefresh?: () => void;
  categories?: string[];
}

const FilterSection: React.FC<FilterSectionProps> = ({ 
  productCount = 0, 
  onSearch, 
  onCategoryChange, 
  onRefresh,
  categories = [] 
}) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(searchTerm);
  };

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    onCategoryChange?.(category);
  };

  const handleRefresh = () => {
    // Clear search and reset to all categories
    setSearchTerm('');
    setSelectedCategory('all');
    // Call parent refresh function
    onRefresh?.();
  };

  // Clear search and reset filters
  const handleClearSearch = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    onSearch?.('');
    onCategoryChange?.('all');
  };

  return (
    <div className="product-header">
      <div className="header-content">
        <Row className="align-items-center">
          {/* Search and Filter Section - Takes most space */}
          <Col xs={12} lg={9}>
            <Row className="g-3 align-items-center">
              {/* Large Search Box - Takes more width */}
              <Col xs={12} md={7} lg={8}>
                <Form onSubmit={handleSearch} className="search-form">
                  <div className="search-box">
                    <FaSearch className="search-icon" />
                    <Form.Control
                      type="text"
                      placeholder="Search products by name, description, or category..."
                      value={searchTerm}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
                      className="search-input"
                    />
                    {searchTerm && (
                      <Button 
                        type="button"
                        variant="link" 
                        className="clear-search-btn"
                        onClick={handleClearSearch}
                        title="Clear search"
                      >
                        ×
                      </Button>
                    )}
                    <Button 
                      type="submit" 
                      variant="primary" 
                      className="search-btn"
                    >
                      Search
                    </Button>
                  </div>
                </Form>
              </Col>

              {/* Category Filter */}
              <Col xs={12} md={3} lg={2}>
                <Dropdown className="category-filter">
                  <Dropdown.Toggle variant="outline" className="filter-toggle">
                    <FaFilter className="filter-icon" />
                    {selectedCategory === 'all' ? 'All Categories' : selectedCategory}
                  </Dropdown.Toggle>
                  <Dropdown.Menu className="filter-menu">
                    <Dropdown.Item 
                      onClick={() => handleCategorySelect('all')}
                      className={selectedCategory === 'all' ? 'active' : ''}
                    >
                      All Categories
                    </Dropdown.Item>
                    <Dropdown.Divider />
                    {categories.map((category, index) => (
                      <Dropdown.Item 
                        key={index}
                        onClick={() => handleCategorySelect(category)}
                        className={selectedCategory === category ? 'active' : ''}
                      >
                        {category}
                      </Dropdown.Item>
                    ))}
                  </Dropdown.Menu>
                </Dropdown>
              </Col>

              {/* Refresh Button */}
              <Col xs={12} md={2} lg={2}>
                <Button 
                  variant="outline" 
                  className="refresh-btn"
                  onClick={handleRefresh}
                  title="Refresh and clear filters"
                >
                  <FaSync className="refresh-icon" />
                  Refresh
                </Button>
              </Col>
            </Row>
          </Col>

          {/* Product Count - Compact on the right */}
          <Col xs={12} lg="auto" className="mb-3 mb-lg-0 mt-3 mt-lg-0">
            <div className="product-count-small">
              <FaBox className="count-icon" />
              <div className="count-content">
                <span className="count-number">{productCount}</span>
                <span className="count-label">Products</span>
              </div>
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default FilterSection;