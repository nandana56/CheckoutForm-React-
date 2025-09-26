import React, { useState } from "react";
import {
  validateName,
  validateEmail,
  validateAddress,
  validatePhone,
  validateCardNumber,
  validateExpiry,
  validateCVV,
} from "../utils/validations";

const CheckoutForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    phone: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  
  const validateField = (field, value) => {
    switch (field) {
      case "name": return validateName(value);
      case "email": return validateEmail(value);
      case "address": return validateAddress(value);
      case "phone": return validatePhone(value);
      case "cardNumber": return validateCardNumber(value);
      case "expiry": return validateExpiry(value);
      case "cvv": return validateCVV(value);
      default: return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    handleValidation(name, value);
  };

  const handleValidation = (field, value) => {
    const error = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const isFormValid = () => {
    return (
      !validateName(formData.name) &&
      !validateEmail(formData.email) &&
      !validateAddress(formData.address) &&
      !validatePhone(formData.phone) &&
      !validateCardNumber(formData.cardNumber) &&
      !validateExpiry(formData.expiry) &&
      !validateCVV(formData.cvv)
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    Object.keys(formData).forEach((field) =>
      handleValidation(field, formData[field])
    );

    if (isFormValid()) {
      setModalVisible(true);
      setIsSubmitted(true);
    }
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setIsSubmitted(false);
  };

  
  const maskedCard = formData.cardNumber
    ? "**** **** **** " + formData.cardNumber.slice(-4)
    : "";

  return (
    <div className="checkout-form">
      <h1>Checkout Form</h1>
      <form onSubmit={handleSubmit}>
        
        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            onBlur={(e) => handleValidation("name", e.target.value)}
            className={errors.name ? "error-input" : ""}
          />
          {errors.name && <p className="error-text">{errors.name}</p>}
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            onBlur={(e) => handleValidation("email", e.target.value)}
            className={errors.email ? "error-input" : ""}
          />
          {errors.email && <p className="error-text">{errors.email}</p>}
        </div>

        <div className="form-group">
          <label>Address</label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            onBlur={(e) => handleValidation("address", e.target.value)}
            className={errors.address ? "error-input" : ""}
          />
          {errors.address && <p className="error-text">{errors.address}</p>}
        </div>

        <div className="form-group">
          <label>Phone Number</label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            onBlur={(e) => handleValidation("phone", e.target.value)}
            className={errors.phone ? "error-input" : ""}
          />
          {errors.phone && <p className="error-text">{errors.phone}</p>}
        </div>

        <div className="form-group">
          <label>Card Number</label>
          <input
            type="text"
            name="cardNumber"
            value={formData.cardNumber}
            onChange={handleChange}
            onBlur={(e) => handleValidation("cardNumber", e.target.value)}
            className={errors.cardNumber ? "error-input" : ""}
          />
          {errors.cardNumber && <p className="error-text">{errors.cardNumber}</p>}
        </div>

        <div className="form-group">
          <label>Expiry Date (MM/YY)</label>
          <input
            type="text"
            name="expiry"
            value={formData.expiry}
            onChange={handleChange}
            onBlur={(e) => handleValidation("expiry", e.target.value)}
            className={errors.expiry ? "error-input" : ""}
          />
          {errors.expiry && <p className="error-text">{errors.expiry}</p>}
        </div>

        <div className="form-group">
          <label>CVV</label>
          <input
            type="password"
            name="cvv"
            value={formData.cvv}
            onChange={handleChange}
            onBlur={(e) => handleValidation("cvv", e.target.value)}
            className={errors.cvv ? "error-input" : ""}
          />
          {errors.cvv && <p className="error-text">{errors.cvv}</p>}
        </div>

        <button type="submit" disabled={!isFormValid()}>
          Submit
        </button>
      </form>

     
      {isSubmitted && (
        <div className={`modal-overlay ${modalVisible ? "show" : ""}`}>
          <div className={`modal ${modalVisible ? "show" : ""}`}>
            <h2>Order Confirmation</h2>
            <p><strong>Name:</strong> {formData.name}</p>
            <p><strong>Email:</strong> {formData.email}</p>
            <p><strong>Address:</strong> {formData.address}</p>
            <p><strong>Phone:</strong> {formData.phone}</p>
            <p><strong>Card Number:</strong> {maskedCard}</p>
            <p><strong>Expiry:</strong> {formData.expiry}</p>
            <button onClick={handleCloseModal}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CheckoutForm;
