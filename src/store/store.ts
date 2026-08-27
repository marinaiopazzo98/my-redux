import { counterState } from "./counter.state"
import { todoState } from "./todos.state"
import { combineReducers, configureStore} from "@reduxjs/toolkit"
import { identityMiddleware } from "./identity.middelware"
import { loggingMiddleware } from "./logging.middleware"
import { usersState } from "./users.state"
import { useDispatch, type TypedUseSelectorHook } from "react-redux"

export const rootReducer = combineReducers({
  counter: counterState.reducer,
  todos: todoState.reducer
  users: usersState.reducer
})


export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(identityMiddleware, loggingMiddleware)
})

type RootState = ReturnType<typeof rootReducer>

export type AppDispatch = typeof store.dispatch

export const useAppSelector = useSelector as TypedUseSelectorHook<RootState>
export const useAppDispatch = useDispatch as () => AppDispatch