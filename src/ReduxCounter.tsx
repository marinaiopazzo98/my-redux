import { Button } from './components/ui/button'
import { useReduxCounter } from './useReduxCounter'

    export function ReduxCounter() {
        const [counter, counterHandlers] = useReduxCounter()
    

    return (
        <div>
            <h3 className="form-label">0</h3>
            <Button variant="primary" onClick={counterHandlers.onIncrement}>Increment</Button>
            <Button variant="primary" onClick={counterHandlers.onDecrement}>Decrement</Button>
            <Button variant="primary" onClick={counterHandlers.onReset}>Reset</Button>
        </div>
    )
}