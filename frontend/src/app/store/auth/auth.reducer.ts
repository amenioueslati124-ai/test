import { createReducer, on } from '@ngrx/store';
import { login, logout } from './auth.action';

export interface AuthState {
  isLoggedIn: boolean;
}

const initialState: AuthState = {
  isLoggedIn: false
};

export const authReducer = createReducer(
  initialState,
  on(login, () => ({ isLoggedIn: true })),
  on(logout, () => initialState)
);
