import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface Count {
    value: number;
}

const initialState: Count = {
    value: 0,
};

const counterSlice = createSlice({
    name: 'counter',
    initialState,
    reducers: {
        // action is an optional parameter
        // increment: (state, action) => {
        //     state.value += 1;
        // }

        // counter/increment -- action type generated automatically
          increment: (state) => {
            state.value += 1;
        },
        decrement: (state) => {
            state.value -= 1;
        },
        incrementByamount: (state , action: PayloadAction<number>) =>{
            state.value += action.payload;
        }
    },
    extraReducers: (builder) => {
        builder.addCase(increaseAsync.fulfilled, (state, action: PayloadAction<number>) => {
            state.value += action.payload;
        }).addCase(increaseAsync.pending, () => {
            // you can set a loading state here if needed
            console.log('Loading...');
        });
    }
});  

export const increaseAsync = createAsyncThunk(
    //have to define the action type
    'counter/increaseAsync', // name of the action
    async (amount: number) => {
        const response = await new Promise<{ data: number }>((resolve) =>
            setTimeout(() => resolve({ data: amount }), 1000)
        );
        return response.data;
    }
);

export const { increment, decrement, incrementByamount } = counterSlice.actions;
export default counterSlice.reducer;