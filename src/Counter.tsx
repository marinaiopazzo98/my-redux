import Button from 'react-bootstrap/esm/Button'
import { useCounter } from './useCounter'
import { button } from 'react-bootstrap'

    export function Counter() {
        const { counter, counterHandlers } = useCounter()

        const CounterStyle = {
            backgroundColor: 'lightblue',
            color: counter % 2 === 0 ? 'white' : 'black',
            textAlign: 'center' as const
        }


    return (
        <div>
            <h3 style={CounterStyle}>{counter}</h3>
            <Button variant="primary" onClick={counterHandlers.onIncrement}>Increment</Button>
            <Button variant="outline-primary" onClick={counterHandlers.onDecrement}>Decrement</Button>
            <Button variant="danger" onClick={counterHandlers.onReset}>Reset</Button>
        </div>
    )
}