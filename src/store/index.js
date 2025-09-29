import {createStore} from "vuex";

export default createStore({
    state: {
        likes: 2
    },
    getters: {
        doubleLikes(state){
            return state.likes * 2
        }
    },
    mutations: {
        incrementLike(state){
            state.likes += 1
        },
        decrementLike(state){
            state.likes -= 1
        }
    },
    actions: {

    },
    modules: {

    }
})