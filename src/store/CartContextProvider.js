import React, { useState } from "react";
import CartContext from "./CartContext";
const CartContextProvider = (props) => {
  const [medicines, setMedicines] = useState([]);
  const addMedicine = (medi) => {
    setMedicines((prevMedicines) => {
      const existingIndex = prevMedicines.findIndex(
        (item) => item.id === medi.id,
      );
      const existingMedicine = prevMedicines[existingIndex];
      if (existingMedicine) {
        const updatedItem = {
          ...existingMedicine,
          quantity: (existingMedicine.quantity || 0) + Number(medi.quantity),
        };
        const newUpdatedItems = [...prevMedicines];
        newUpdatedItems[existingIndex] = updatedItem;
        return newUpdatedItems;
      }
      else{
            return [...prevMedicines, { ...medi, quantity: Number(medi.quantity) || 0 }]
      }
    });
  };
  console.log(medicines);
  const cartcontext = {
    medicine: medicines,
    addMedicine: addMedicine,
  };
  return (
    <CartContext.Provider value={cartcontext}>
      {props.children}
    </CartContext.Provider>
  );
};
export default CartContextProvider;
