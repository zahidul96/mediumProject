import React, { useState } from "react";
import NavBar from "./nav/NavBar";
import Form from "./form/Form";
import CartContextProvider from "./store/CartContextProvider";
import AllMedicines from "./medicines/AllMedicines";
import FormModal from "./modal/FormModal";
import AiChatBot from "./AiChatBot";
const App = () => {
  const [isShowModal, setIsShowModal] = useState(false);
  const showModalHandler = () => {
    setIsShowModal(!isShowModal);
  };
  return (
    <>
      <CartContextProvider>
        <NavBar onShowModal={showModalHandler} />
        <Form />
        <AllMedicines />
        {isShowModal && <FormModal onshowModal={showModalHandler} />}
      </CartContextProvider>
      <AiChatBot />
    </>
  );
};

export default App;
