import { createSlice, PayloadAction } from "@reduxjs/toolkit"
import { AppDispatch } from "./store"
import {axios} from "axios"

export type User = {
  id: number
  name: string
  avatarUrl: string
  bio: string
}

export const usersState = createSlice({
  name: "users",
  initialState: [] as User[],
  reducers: {
    setUsers(state, action: { payload: { users: User[] } }) 
    clear: () => [] as User[],
  },
})

export function getUsers() {
  return async function (dispatch: AppDispatch) {
    const response = await axios.get<User[]>("https://jsonplaceholder.typicode.com/users")
    const data = response.data

    dispatch(usersState.actions.setUsers({ users: data }))
}