import { createSlice } from "@reduxjs/toolkit";
import { playSound } from "../../utils/AddToCartSound";
import { AddToCartToast } from "../../utils/AddToCartToast"

const getCartFromStorage = () => {
    try {
        const saved = localStorage.getItem("cartItems");
        const parsed = saved ? JSON.parse(saved) : [];

        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        return [];
    }
}



const initialState = {
    cartItems: getCartFromStorage(),
    localstore: []
}

const cartItems = createSlice({
    name: "cart",
    initialState,

    reducers: {

        addToCart: (state, action) => {
            const item = action.payload

            const exist = state.cartItems.find((i) => {
                return i.id === item.id
            })
            if (!exist) {
                state.cartItems.push(item)
                playSound();
                AddToCartToast(item)
                state.localstore.push(item)
                localStorage.setItem("cartItems", JSON.stringify(state.localstore))
            }

        },

        removeToCart: (state, action) => {
            state.cartItems = state.cartItems.filter((i) => {
                return action.payload.id !== i.id

            })
        },

        removeToLocalStore: (state, action) => {
            state.localstore = state.localstore.filter((i) => {
                return action.payload.id !== i.id
            })
            localStorage.setItem("cartItems", JSON.stringify(state.localstore))
        },

        decreaseQty: (state, action) => {
            let item = action.payload

            const exist = state.cartItems.find((i) => {
                return i.id === item.id
            })

            if (exist && exist.quantity > 1) {
                exist.quantity--
            }
        },

        increaseQty: (state, action) => {
            let item = action.payload

            const exist = state.cartItems.find((i) => {
                return i.id === item.id
            })

            if (exist) {
                exist.quantity++
            }

        },

        clearCart: (state, action) => {
            state.cartItems = []
            localStorage.removeItem("cartItems")
        },

        handleDeals: (state, action) => {
            let item = action.payload

            const exist = state.cartItems.find((i) => {
                return i.id === item.id
            })

            if (!exist) {
                state.cartItems.push(item)
            }
        }


    }
})

export const { addToCart, removeToCart, removeToLocalStore, decreaseQty, increaseQty, clearCart, handleDeals } = cartItems.actions
export default cartItems.reducer