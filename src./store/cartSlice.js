import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    totalQuantity: 0,
    totalPrice: 0,
  },
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload
      const existing = state.items.find(item => item.id === product.id)

      if (existing) {
        existing.quantity += 1
      } else {
        state.items.push({ ...product, quantity: 1 })
      }

      state.totalQuantity += 1
      state.totalPrice += product.price
    },
    removeFromCart: (state, action) => {
      const id = action.payload
      const item = state.items.find(item => item.id === id)
      if (!item) return

      state.totalQuantity -= item.quantity
      state.totalPrice -= item.price * item.quantity
      state.items = state.items.filter(item => item.id !== id)
    },
    increaseQuantity: (state, action) => {
      const item = state.items.find(i => i.id === action.payload)
      if (item) {
        item.quantity += 1
        state.totalQuantity += 1
        state.totalPrice += item.price
      }
    },
    decreaseQuantity: (state, action) => {
      const item = state.items.find(i => i.id === action.payload)
      if (item && item.quantity > 1) {
        item.quantity -= 1
        state.totalQuantity -= 1
        state.totalPrice -= item.price
      }
    },
  },
})

export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity } = cartSlice.actions
export default cartSlice.reducer
