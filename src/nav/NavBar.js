import React,{useContext,useState} from "react";
import CartContext from "../store/CartContext";
import "./NavBar.css"
const NavBar = (props)=>{
  const {medicine,quantity} = useContext(CartContext);
  let total = 0;
  medicine.forEach((ele)=>{
    total = total + ele.quantity
  })
    return(
      <div className="cart" onClick={props.onShowModal}>
        <div className="cart-item">
        <span>Your cart</span>
        <div className="badge">{total}</div>
        </div>
        </div>
    )
}
export default NavBar;