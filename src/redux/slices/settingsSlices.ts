import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type ThemeMode = 'light' | 'dark' | 'system';

interface SettingState {
  themeMode: ThemeMode;
  stepLengthCm: number;
  weightKg: number;
}

const initialState: SettingState = {
  themeMode: 'system',
  stepLengthCm: 75,
  weightKg: 72,
}

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setThemeMode(state, action: PayloadAction<ThemeMode>) {
      state.themeMode = action.payload;
    },
    updateProfile(state, action: PayloadAction<Partial<SettingState>>) {
      Object.assign(state, action.payload);
    }
  }
})


export const { setThemeMode, updateProfile} = settingsSlice.actions
export default settingsSlice.reducer;