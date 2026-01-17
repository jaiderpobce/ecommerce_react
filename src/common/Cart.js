import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import "./../main.css";
import { useEffect } from "react";
import { getCartTotal, removeItem, updateQuantity } from "../redux/cartSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const { data: cartProducts, totalAmount } = useSelector(
    (state) => state.cart
  );
  
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  useEffect(() => {
    dispatch(getCartTotal());
  }, [useSelector((state) => state.cart)]);

  const handleRemoveItem = (itemId) => {
    dispatch(removeItem({ id: itemId }));
  };

  const increaseQty = (cartProductId, currentQty) => {
    const newQty = currentQty + 1;
    dispatch(updateQuantity({ id: cartProductId, quantity: newQty }));
  };

  const decreaseQty = (cartProductId, currentQty) => {
    const newQty = Math.max(currentQty - 1, 1);
    dispatch(updateQuantity({ id: cartProductId, quantity: newQty }));
  };

  const handlePayment = () => {
    setShowPaymentModal(true);
  };

  return (
    <div className="bg-white p-4">
      <div className="flex justify-between items-center pb-4 border-b-2">
        <h1 className="text-xl font-semibold">Carrito de compra</h1>
      </div>
      <div className="h-screen overflow-y-auto">
        {cartProducts.length === 0 ? (
          <p className="font-bold text-2xl text-center">Tu carrito está vacío</p>
        ) : (
          <ul className="cart-img p-2" style={{ overflowY: "auto", maxHeight: "calc(100vh - 150px)" }}>
            {cartProducts.map((item, index) => (
              <li key={index} className="mb-2">
                <div>
                  <img className="img" src={item.img} alt={item.img} />
                  <p className="font-semibold">{item.name}</p>
                  <p className="ml-2 text-gray-600">${item.price}</p>
                </div>
                <div className="">
                  <div className="quantity flex items-center p-1">
                    <div className="input-group-btn">
                      <button
                        type="button"
                        onClick={() => decreaseQty(item.id, item.quantity)}
                        className="btn btn-sm btn-minus rounded-circle bg-light border hover:bg-purple-500"
                      >
                        <i className="fa fa-minus"></i>
                      </button>
                    </div>
                    <span className="ps-2 pe-2 text-xl font-bold">
                      {item.quantity || 1}
                    </span>
                    <div className="input-group-btn">
                      <button
                        onClick={() => increaseQty(item.id, item.quantity)}
                        className="btn btn-sm btn-plus rounded-circle bg-light border hover:bg-purple-500"
                      >
                        <i className="fa fa-plus"></i>
                      </button>
                    </div>
                  </div>
                  <span className="font-bold"> $ {item.totalPrice}</span>
                </div>
                <div
                  className="bg-black text-white text-xl p-2 rounded-full hover:bg-purple-500 cursor-pointer"
                  onClick={() => handleRemoveItem(item.id)}
                >
                  <i className="fa fa-times"></i>
                </div>
              </li>
            ))}
            <button
              onClick={handlePayment}
              className="bg-black text-white text-2xl uppercase p-2 rounded-full hover:bg-purple-500 cursor-pointer"
            >
              <i className="fa fa-shopping-cart mr-2"></i>Total: ${totalAmount}
            </button>
          </ul>
        )}
      </div>
      {showPaymentModal && (
        <div className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-8 rounded-lg">
            <h2 className="text-xl font-semibold mb-4">Pasarela de Pago</h2>
            <form>
              <div className="mb-4">
                <label htmlFor="cardNumber" className="block mb-2">Número de Tarjeta</label>
                <input type="text" id="cardNumber" className="border p-2 w-full" />
              </div>
              <div className="mb-4">
                <label htmlFor="expiryDate" className="block mb-2">Fecha de Expiración</label>
                <input type="text" id="expiryDate" className="border p-2 w-full" />
              </div>
              <div className="mb-4">
                <label htmlFor="cvv" className="block mb-2">CVV</label>
                <input type="text" id="cvv" className="border p-2 w-full" />
              </div>
              <div className="mb-4">
                <label htmlFor="cardHolder" className="block mb-2">Nombre del Titular</label>
                <input type="text" id="cardHolder" className="border p-2 w-full" />
              </div>
              <button type="submit" className="bg-black text-white px-4 py-2 rounded hover:bg-purple-500">Pagar</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;


