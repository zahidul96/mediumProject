import React, { useState, useContext } from "react";
import CartContext from "../store/CartContext";
import "./Form.css";
const Form = () => {
  const [enteredMedicine, setEnteredMedicine] = useState("");
  const [enteredDescription, setEnteredDescription] = useState("");
  const [enteredPrice, setEnteredPrice] = useState("");
  const { addMedicine } = useContext(CartContext);
  const submitHandler = (event) => {
    if (enteredMedicine.length === 0 || enteredDescription.length === 0) {
      return;
    }
    event.preventDefault();
    const medicineList = {
      medicine: enteredMedicine,
      description: enteredDescription,
      price: enteredPrice,
      id: Math.random().toString(),
    };
    addMedicine(medicineList);
    setEnteredMedicine("");
    setEnteredDescription("");
    setEnteredPrice("");
  };
  return (
    <div>
      <form onSubmit={submitHandler} className="form">
        <h2>Add your Medicine</h2>
        <div className="form-input">
          <label htmlFor="medicine">Medicine</label>
          <input
            type="text"
            id="medicine"
            value={enteredMedicine}
            onChange={(event) => setEnteredMedicine(event.target.value)}
          />
          <label htmlFor="description">Description</label>
          <input
            type="text"
            id="description"
            value={enteredDescription}
            onChange={(event) => setEnteredDescription(event.target.value)}
          />
          <label htmlFor="price">Price</label>
          <input
            type="number"
            id="price"
            value={enteredPrice}
            onChange={(event) => setEnteredPrice(event.target.value)}
          />
          <button type="submit">Add</button>
        </div>
      </form>
    </div>
  );
};
export default Form;
