import React,{useState} from "react";
const MedicineItem = ({ item, addQunatity }) => {
  // Each item now has its OWN private state
  const [enteredQuantity, setQuantity] = useState("");

  return (
    <li>
      <strong>{item.medicine}</strong> {item.description} ${item.price}
      <input
        type="number"
        value={enteredQuantity}
        onChange={(e) => setQuantity(e.target.value)}
      />
      <button onClick={() => addQunatity(item, enteredQuantity, setQuantity)}>
        + Add
      </button>
    </li>
  );
};
export default MedicineItem;