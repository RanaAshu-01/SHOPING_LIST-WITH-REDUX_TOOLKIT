import { createContext, useState, useEffect } from "react";
import slidesData from "../data/slideData";
import autoScrollImages from "../data/autoScrollImages.js";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";


export const CartContext = createContext();

const CartProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");
  const [showPopUp, setShowPopUp] = useState(false)
  const [loader, setLoader] = useState(true)
  const [accountOpen, setAccountOpen] = useState(false)
  const [showEdit, setShowEdit] = useState(false)
  const navigate = useNavigate()
  const products = useSelector((state) => state.products.items)


  useEffect(() => {
    if (slidesData && slidesData.length > 2 && autoScrollImages && autoScrollImages.length > 5 ) {
      setLoader(false);
    } else {
      setLoader(true);

    }
  }, [ slidesData, autoScrollImages, products]);



  const handlePayment = (amount) => {
    const options = {
      key: "rzp_test_SVTrrkoZoAymLd",
      amount: amount * 100,
      currency: "INR",
      name: "ShopZone",

      handler: function (response) {
        alert("Payment Success: " + response.razorpay_payment_id);
      },

      prefill: {
        name: "Ashu",
        email: "ashu@test.com",
      },

      theme: {
        color: "#3399cc",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  const handleNavigate = (items) => {
    if (items.product === "Mobile Offers") {
      navigate("/mobile")
    } else if (items.product === "Electronics Offers") {
      navigate("/electronics")
    } else if (items.product === "Fashion Offers") {
      navigate("/fashion")
    }
  }





  return (
    <CartContext.Provider
      value={{ products,  setCategory, category, showPopUp, setShowPopUp, setLoader, loader, accountOpen, setAccountOpen, setUser, user, setSearchTerm, searchTerm, handlePayment, slidesData, autoScrollImages, handleNavigate, showEdit, setShowEdit }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
