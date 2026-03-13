import React, { useContext, useState } from "react";
import CartContext from "../store/CartContext";
import "./AllMedicines.css";
import MedicineItem from "./MedicineItem";
const AllMedicines = () => {
  const { medicine, addMedicine } = useContext(CartContext);
  const addQunatity = (oldItem, enteredQuantity,setQuantity) => {
    const quantityToAdd = enteredQuantity ? Number(enteredQuantity) : 1;

    if (quantityToAdd <= 0) return;

    addMedicine({
      ...oldItem,
      quantity: quantityToAdd,
    });
    setQuantity("")
  };
  console.log(medicine);
  return (
    <div>
      {/* <ul className="item">
        {medicine.map((item, i) => (
          <li key={i}>
            <strong>{item.medicine+" "}</strong> 
            {item.description} ${item.price}{" "}
            <input
              type="number"
              value={enteredQuantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
            <button onClick={() => addQunatity(item)}>+ Add</button>
          </li>
        ))}
      </ul> */}
      {medicine.map((item, i) => (
        <MedicineItem key={i} item={item} addQunatity={addQunatity} />
      ))}
    </div>
  );
};
export default AllMedicines;
