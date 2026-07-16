import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type Priority = 'low' | 'medium' | 'high';

export type User = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  active: boolean;
};

type UsersState = {
  users: User[];
};

const initialState: UsersState = {
  users: [],
};

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    getUsers(state, action: PayloadAction<User[]>){
      state.users = action.payload;
    },
    addUser(state, action: PayloadAction<User>){
      state.users.push(action.payload)
    },
    deleteUser(state, action: PayloadAction<number>){
      state.users = state.users.filter(user => user.id !== action.payload)
    },
    editUser(state, action: PayloadAction<User>){
      const user = state.users.find(user => user.id === action.payload.id)
      if(user){
        Object.assign(user, action.payload);
      }
    },
    toggleUserActive(state, action: PayloadAction<number>){
      const user = state.users.find(user => user.id === action.payload)
      if(user) {
        user.active = !user.active
      }
    }
  },
});


export default usersSlice.reducer;
export const { getUsers, addUser, deleteUser, editUser, toggleUserActive } =
  usersSlice.actions;

// addUser
// deleteUser
// editUser
// toggleUserActive