import { Middleware } from "redux"
import { RootState } from "./store"

export const identityMiddleware: Middleware<{}, RootState> = (store: any) => (next: any) => (action: any) => {
    next(action)
}