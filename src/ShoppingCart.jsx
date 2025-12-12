import { useReducer } from "react"

export const ShoppingCart = () => {
  const initialState = {
    items: [
      //{id, name, price, quantity}
    ],
    totalAmount: 0,
    totalItems: 0
  }
  const [state, dispatch] = useReducer(reducer, initialState)
  const products = [
    { id: 1, name: "Laptop", price: 49.99 },
    { id: 2, name: "iPhone", price: 39.99 },
    { id: 3, name: "Macbook", price: 29.99 },
  ]
  return (
    <div>
      <h2>Products</h2>
      {
        products.map((product) => (
          <div key={product.id}>
            <p>{product.name} - ${product.price}</p>
            <button onClick={() => dispatch({
              type: "ADD_ITEM",
              payload: product
            })}></button>
          </div>
        ))
      }
      <h2>Shopping Cart</h2>
      {
        state.items.length === 0
          ? (
            <p>Your cart is empty</p>
          ) : (
            <div>
              {
                state.items.map((item) => (
                  <div key={item.id}>
                    <h3>{item.name} - ${item.price} X {item.quantity}</h3>
                  </div>
                ))
              }
            </div>
          )
      }
      <h4>Total Items: {state.totalItems}</h4>
      <h4>Total Amount: ${state.totalAmount}</h4>
    </div>
  )
}