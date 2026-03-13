import React,{useContext} from "react";
import CartContext from "../store/CartContext";
import Modal from "./CartModal";
const FormModal = (props)=>{
    console.log("done",props)
    const {medicine} = useContext(CartContext)
    const cartItems = (
        <ul>
            {medicine.map((item)=>(
                <li>{item.medicine +" "}{item.description}${item.price+" "}Q:{item.quantity}</li>
            ))}
        </ul>
    )
    return(
        <Modal onshowModal={props.onshowModal}>
             {cartItems}
             {console.log("yessss")}

        </Modal>
    )
}
export default FormModal;