import React, { Fragment } from "react";
import "./CartModal.css";
import ReactDOM from "react-dom";
const Backdrop = (props) => {
  return <div className="backdrop" onClick={props.onshowModal}></div>;
};
const ModalOverLay = (props) => {
  return <div className="modal">{props.children}</div>;
};
const portalElement = document.getElementById("overlay-backdrop");
const portalElementSecond = document.getElementById("overlay");
const Modal = (props) => {
    console.log("modal called",props)
  return (
    <Fragment>
      {ReactDOM.createPortal(
        <Backdrop onshowModal={props.onshowModal}/>,
        portalElement,
      )}
      {ReactDOM.createPortal(
        <ModalOverLay>{props.children}</ModalOverLay>,
        portalElementSecond,
      )}
    </Fragment>
  );
};

export default Modal;
