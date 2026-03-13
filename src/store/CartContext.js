import React from "react";
const CartContext = React.createContext({
    medicine:[],
    addMedicine:()=>{},

})
export default CartContext;