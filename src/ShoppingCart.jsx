import { useReducer } from "react"

export const ShoppingCart = () => {

  const ADD_ITEM = "ADD_ITEM";
  const REMOVE_ITEM = "REMOVE_ITEM";
  const UPDATE_QUANTITY = "UPDATE_QUANTITY";

  const initialState = {
    items: [
      //0 -> {id, name, price, quantity},
      //1 -> {id, name, price, quantity},
    ],
    totalAmount: 0,
    totalItems: 0
  }
  const reducer = (state, action) => {
    switch (action.type) {
      case ADD_ITEM:
        const existingItemIndex = state.items.findIndex(item => item.id === action.payload.id)
        let updatedItems;
        if (existingItemIndex >= 0) {
          updatedItems = [...state.items];
          updatedItems[existingItemIndex] = {
            ...updatedItems[existingItemIndex],
            quantity: updatedItems[existingItemIndex].quantity + 1
          }
        } else {
          updatedItems = [
            ...state.items,
            {
              quantity: 1,
              ...action.payload
            }
          ]
        }
        return {
          ...state,
          items: updatedItems,
          totalAmount: updatedItems.reduce((total, item) => total + item.price * item.quantity, 0),
          totalItems: updatedItems.reduce((total, item) => total + item.quantity, 0)
        }
        case REMOVE_ITEM:
          const filteredItems = state.items.filter((item) => item.id !== action.payload.id);
          return {
            ...state,
            items: filteredItems,
            totalAmount: filteredItems.reduce((total, item) => total + item.price * item.quantity, 0),
            totalItems: filteredItems.reduce((total, item) => total + item.quantity, 0)
          }
          case UPDATE_QUANTITY:
            if(action.payload.quantity === 0) {
              return reducer(state, {
                type: REMOVE_ITEM,
                payload: {id: action.payload.id}
              })
            }
            const updatedItemsQuantity = state.items.map((item) => item.id === action.payload.id ? {...item, quantity: action.payload.quantity} : item);
            return {
              ...state,
              items: updatedItemsQuantity,
              totalAmount: updatedItemsQuantity.reduce((total, item) => total + item.price * item.quantity, 0),
              totalItems: updatedItemsQuantity.reduce((total, item) => total + item.quantity, 0),
            }
      default:
        return state;
    }
  }
  const [state, dispatch] = useReducer(reducer, initialState)
  const products = [
    { id: 1, name: "Laptop", price: 49.99 },
    { id: 2, name: "iPhone", price: 39.99 },
    { id: 3, name: "Macbook", price: 29.99 },
  ]
  // console.log(state)
  return (
    <div>
      <h2>Products</h2>
      {
        products.map((product) => (
          <div key={product.id}>
            <p>{product.name} - ${product.price}</p>
            <button onClick={() => dispatch({
              type: ADD_ITEM,
              payload: product
            })}>Add to cart</button>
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
                    <button onClick={() => dispatch({
                      type: UPDATE_QUANTITY,
                      payload: {quantity: item.quantity - 1, id: item.id}
                    })}>-</button>
                    <button onClick={() => dispatch({
                      type: UPDATE_QUANTITY,
                      payload: {quantity: item.quantity + 1, id: item.id}
                    })}>+</button>
                    <button onClick={() => dispatch({
                      type: REMOVE_ITEM,
                      payload: {id: item.id}
                    })}>Remove</button>
                  </div>
                ))
              }
            </div>
          )
      }
      <h4>Total Items: {state.totalItems}</h4>
      <h4>Total Amount: ${state.totalAmount.toFixed(2)}</h4>
    </div>
  )
}