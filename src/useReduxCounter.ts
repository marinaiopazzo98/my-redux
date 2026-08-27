import { useAppSelector, useAppDispatch } from './store/store'

export function useReduxCounter() {
    const counter = useAppSelector((state: RootState) => state.counter)
    const dispatch = useAppDispatch()

    function handleCounterIncrement() {
        dispatch(counterState.actions.increment(1))
    } 
    function handleCounterDecrement() {
        dispatch(counterState.actions.decrement(1))
    }
    function handleCounterReset() {
        dispatch(counterState.actions.reset(undefined))
    }   

    return [counter, {
        onIncrement: handleCounterIncrement,
        onDecrement: handleCounterDecrement,
        onReset: handleCounterReset
    }] as const
}