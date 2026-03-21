import React, { useState } from "react";
import { Modal, Button, Row, Col, Form, Badge, Spinner } from "react-bootstrap";
import { FaStar, FaRegStar } from "react-icons/fa";
import { deleteProduct } from "../actions/ProductActions";
import { errorMessage, successMessage } from "../helpers/ToastNotificationHelper";
import { confirmAlert } from "../helpers/SwalAlertHelper";
import HeaderNavbar from "./HeaderNavbar";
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

interface Props {
  showModal: boolean;
  product: Product;
  onClose: () => void;
  onUpdateSuccess?: (updatedProduct: Product) => void;

  // IMPORTANT ⭐ parent list update
  onDeleteSuccess?: (id: number) => void;
}

const ProductDetailModal: React.FC<Props> = ({
  showModal,
  product,
  onClose,
  onDeleteSuccess,
  onUpdateSuccess
}) => {

  const [zoom, setZoom] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [loading, setLoading] = useState(false);

  const [data, setData] = useState<Product>(product);

  const [editData, setEditData] = useState({
    title: product.title,
    price: product.price,
    description: product.description,
    category: product.category,
  });

  const renderStars = (rating: number) =>
    [...Array(5)].map((_, i) =>
      i < rating ? <FaStar key={i} className="text-warning" /> : <FaRegStar key={i} />
    );

  // ======================= DELETE ==========================
  const handleDelete = (id: number) => {
    confirmAlert("Do you really want to delete this product?", () => {
      setLoading(true);

      deleteProduct(id, (response: any) => {
        setLoading(false);

        if (response) {
          successMessage("Product deleted successfully");

          const products = JSON.parse(localStorage.getItem("products") || "[]");

          const updatedProducts = products.filter(
            (item: { id: number }) => item.id !== id
          );

          localStorage.setItem("products", JSON.stringify(updatedProducts));

          onDeleteSuccess && onDeleteSuccess(id);

          onClose();
        } else {
          errorMessage("Failed to delete product");
        }
      });
    });
  };
  // ==========================================================

  const handleSave = async () => {
    setLoading(true);

    setTimeout(() => {
      const updated = { ...data, ...editData };

      const products = JSON.parse(localStorage.getItem("products") || "[]");

      const updatedProducts = products.map((item: Product) =>
        item.id === data.id ? updated : item
      );

      localStorage.setItem("products", JSON.stringify(updatedProducts));

      setData(updated);

      onUpdateSuccess && onUpdateSuccess(updated);

      successMessage("Product updated successfully");

      setIsEdit(false);
      setLoading(false);
    }, 800);
  };

  const handleCancel = () => {
    setIsEdit(false);
    setEditData({
      title: data.title,
      price: data.price,
      description: data.description,
      category: data.category,
    });
  };

  return (
    <>
      <Modal show={showModal} centered scrollable size="lg" onHide={onClose}>
        <Modal.Header closeButton>
          <Modal.Title>{isEdit ? "Edit Product" : "Product Details"}</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Row>

            <Col md={5}>
              <img
                src={data.image}
                className="img-fluid rounded shadow"
                style={{ cursor: "zoom-in" }}
                onClick={() => setZoom(true)}
              />
            </Col>

            <Col md={7}>
              {!isEdit ? (
                <>
                  <h4>{data.title}</h4>

                  <Badge bg="info" className="mb-2">
                    {data.category}
                  </Badge>

                  <h5 className="text-success">${data.price}</h5>

                  <div className="d-flex align-items-center mb-2">
                    {renderStars(Math.round(data.rating.rate))}
                    <small className="ms-2 text-muted">{data.rating.count} reviews</small>
                  </div>

                  <p>{data.description}</p>

                  <Button className="me-2" onClick={() => setIsEdit(true)}>
                    Edit
                  </Button>

                  {/* ⭐ DELETE BUTTON HERE */}
                  <Button variant="outline-danger" onClick={() => { handleDelete(data.id) }}>
                    {loading ? "Deleting..." : "Delete"}
                  </Button>
                </>
              ) : (
                <>
                  {loading ? (
                    <div className="text-center py-4">
                      <Spinner animation="border" />
                      <p>Saving...</p>
                    </div>
                  ) : (
                    <>
                      <Form.Group className="mb-3">
                        <Form.Label>Title</Form.Label>
                        <Form.Control
                          value={editData.title}
                          onChange={(e) =>
                            setEditData({ ...editData, title: e.target.value })
                          }
                        />
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label>Price</Form.Label>
                        <Form.Control
                          type="number"
                          value={editData.price}
                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              price: Number(e.target.value),
                            })
                          }
                        />
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label>Category</Form.Label>
                        <Form.Control
                          value={editData.category}
                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              category: e.target.value,
                            })
                          }
                        />
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label>Description</Form.Label>
                        <Form.Control
                          as="textarea"
                          rows={3}
                          value={editData.description}
                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              description: e.target.value,
                            })
                          }
                        />
                      </Form.Group>

                      <Button className="me-2" onClick={handleSave}>
                        Save
                      </Button>

                      <Button variant="secondary" onClick={handleCancel}>
                        Cancel
                      </Button>
                    </>
                  )}
                </>
              )}
            </Col>
          </Row>
        </Modal.Body>

        <Modal.Footer>

        </Modal.Footer>
      </Modal>

      {/* ZOOM IMAGE */}
      {zoom && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-75 
          d-flex align-items-center justify-content-center"
          style={{ zIndex: 2000, cursor: "zoom-out" }}
          onClick={() => setZoom(false)}
        >
          <img src={data.image} className="img-fluid rounded" style={{ maxHeight: "90%" }} />
        </div>
      )}
    </>
  );
};

export default ProductDetailModal;


