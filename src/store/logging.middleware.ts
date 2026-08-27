import { Middleware } from "redux"
import { RootState } from "./store"

export const loggingMiddleware: Middleware<{}, RootState> = (store: any) => (next: any) => (action: any) => {
    console.log("Dispatching action:", action)

    return next(action)
} 