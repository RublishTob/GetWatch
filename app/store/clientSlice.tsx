import {createSlice, createAsyncThunk, PayloadAction} from "@reduxjs/toolkit"


export type Client = {
    id:number
    name:string
}

type ClientsState = {
    allClients: Client[];
    loading: boolean;
    error: string | null;
}

const initialState: ClientsState = {
    allClients:[
        {id:1,name:"Vika"},
        {id:2,name:"Dima"}
    ],
    loading:false,
    error:""
}

export const fetchClients = createAsyncThunk("clients/fetch", async ()=> {
    const response = await fetch("https://fakestoreapi.com/products");
    const data = await response.json();

    return data.map((item:any) => ({
        id: item.id,
        name:item.name
    }))
});


const clientsSlice = createSlice({
    name:"clients",
    initialState,
    reducers: {},
    extraReducers:(buiider) => {
        buiider
        .addCase(fetchClients.pending,(state) => {
            state.loading = true;
        })
        .addCase(fetchClients.fulfilled,(state, action:PayloadAction<Client[]>) => {
            state.loading = false;
            state.allClients = action.payload;
        })
        .addCase(fetchClients.rejected, (state, action)=>{
            state.loading=false;
            state.error = action.error.message || "Ошибка загрузки"
        })
    }
})

export default clientsSlice.reducer