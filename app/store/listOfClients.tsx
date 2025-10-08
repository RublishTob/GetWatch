import {createSlice,PayloadAction} from "@reduxjs/toolkit"
import {Client} from "./clientSlice"

type ListState = {
    clients:Client[]
};
const initialState:ListState = {
    clients:[
        {id:0,name:"Vika"},
        {id:1,name:"Dima"}
    ]
};

const toJson = function<T>(obj:T):Promise<string>{
    return new Promise((resolve,reject) =>{
        try{
            const res = JSON.stringify(obj)
            resolve(res);
        }
        catch (error){
            reject(error);
        }
    })
}

const listOfClientSlice = createSlice({
    name:"listOfClients",
    initialState,
    reducers: {
        addClient(state, action: PayloadAction<string>) {
            const newClient: Client = {
                id: state.clients.length,
                name: action.payload
            }
            state.clients.push(newClient);
            toJson(state.clients).then((res) => console.log(res));
        },
        removeClient(state, action:PayloadAction<number>)
        {
            state.clients = state.clients.filter((item)=>item.id!==action.payload)
        },
        clearClients(state){
            state.clients = []
        }
    }
});

export const {addClient, removeClient, clearClients} = listOfClientSlice.actions;
export default listOfClientSlice.reducer;