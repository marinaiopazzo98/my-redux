import { createSlice } from "@reduxjs/toolkit"

export const counterState = createSlice({
    name: "counter",
    initialState: 0,
    reducers: {
        increment: (state, action: { payload: { value: number } }) => state + action.payload.value,
        decrement: (state, action: { payload: { value: number } }) => state - action.payload.value,
        reset: (_state, action: { payload: { value: number | undefined } }) => action.payload.value ?? 0
    }
})
