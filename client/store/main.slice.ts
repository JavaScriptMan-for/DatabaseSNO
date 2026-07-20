import { createSlice, PayloadAction } from "@reduxjs/toolkit" 

interface StateType {
    page_state: string
}

const initialState: StateType = {
    page_state: '1'
}

const main_slice = createSlice({
    initialState,
    name: "main_slice",
    reducers: {
        setPageState(state, action: PayloadAction<string | null | undefined>) {
            if(!action.payload) {
                state.page_state = '1'
            } else {
                const number_page = parseInt(action.payload)
                if(isNaN(number_page)) {
                    state.page_state = '1'
                } else {
                    state.page_state = String(number_page)
                }
            }
        }
    }
})

export const { setPageState } = main_slice.actions
export default main_slice.reducer