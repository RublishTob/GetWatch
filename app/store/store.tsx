import {configureStore} from "@reduxjs/toolkit"
import clientReducer from "./clientSlice"
import listOfClientsReducer from "./listOfClients"

export const store = configureStore({
    reducer: {
        clients: clientReducer, 
        listOfclients: listOfClientsReducer
    },
});

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export default store;