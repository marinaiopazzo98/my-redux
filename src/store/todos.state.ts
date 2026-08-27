export type Todo = {
  id: number
  text: string
}

export const todoState = createSlice({
  name: "todos",
  initialState: [] as Todo[],
    reducers: {
        add(state, action: { payload: { todo: Todo } }) => {
            state.push(action.payload.todo)
        },
        remove(state, action: { payload: { id: number } }) => state.filter(todo => todo.id !== action.payload.id),
        edit(state, action: { payload: { id: number, text: string } }) => {
            const todoIndex = state.find(todo => todo.id === action.payload.id)
            if (todoIndex !== -1) {
                state[todoIndex].text = action.payload.text}
            }
        }
        set(state, action: { payload: { todos: Todo[] } }) => action.payload.todos
    }
})
 