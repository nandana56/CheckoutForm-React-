import React, { useState, useEffect } from "react";

const ConfirmationModal = ({ formData, onClose }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true); 
  }, []);

  const handleClose = () => {
    setVisible(false); 
    setTimeout(() => onClose(), 300); 
  };

  
  const maskedCard = formData.cardNumber
    ? "**** **** **** " + formData.cardNumber.slice(-4)
    : "";

  return (
    <div className={`modal-overlay ${visible ? "show" : ""}`}>
      <div className={`modal ${visible ? "show" : ""}`}>
        <h2>Order Confirmation</h2>
        <p><strong>Name:</strong> {formData.name}</p>
        <p><strong>Email:</strong> {formData.email}</p>
        <p><strong>Address:</strong> {formData.address}</p>
        <p><strong>Phone:</strong> {formData.phone}</p>
        <p><strong>Card Number:</strong> {maskedCard}</p>
        <p><strong>Expiry:</strong> {formData.expiry}</p>
        <button onClick={handleClose}>Close</button>
      </div>
    </div>
  );
};

export default ConfirmationModal;
