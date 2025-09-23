import { createSlice } from '@reduxjs/toolkit'


const initialState = {
items: {}, // keyed by id: { id, name, price, image, quantity }
totalQuantity: 0,
totalPrice: 0,
}


const cartSlice = createSlice({
name: 'cart',
initialState,
reducers: {
addItem: (state, action) => {
const item = action.payload
const id = item.id
if (!state.items[id]) {
state.items[id] = { ...item, quantity: 1 }
} else {
state.items[id].quantity += 1
}
state.totalQuantity += 1
state.totalPrice = +(state.totalPrice + item.price).toFixed(2)
},
increase: (state, action) => {
const id = action.payload
if (!state.items[id]) return
state.items[id].quantity += 1
state.totalQuantity += 1
state.totalPrice = +(state.totalPrice + state.items[id].price).toFixed(2)
},
decrease: (state, action) => {
const id = action.payload
if (!state.items[id]) return
state.items[id].quantity -= 1
state.totalQuantity -= 1
state.totalPrice = +(state.totalPrice - state.items[id].price).toFixed(2)
if (state.items[id].quantity <= 0) {
delete state.items[id]
}
},
removeItem: (state, action) => {
const id = action.payload
if (!state.items[id]) return
const qty = state.items[id].quantity
const price = state.items[id].price * qty
state.totalQuantity -= qty
state.totalPrice = +(state.totalPrice - price).toFixed(2)
delete state.items[id]
},
clearCart: (state) => {
state.items = {}
state.totalQuantity = 0
state.totalPrice = 0
},
},
})


export const { addItem, increase, decrease, removeItem, clearCart } = cartSlice.actions
export default cartSlice.reducer
