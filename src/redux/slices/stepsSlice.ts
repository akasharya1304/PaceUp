import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { DayRecord, StepsState } from "../../components/steps/types";
import { buildDemoDays } from "../../components/steps/demoData";

const initialState: StepsState = {
  dailyGoal: 10000,
  days: {},
};

const stepsSlice = createSlice({
  name: 'steps',
  initialState,
  reducers: {
    setDailyGoal(state, action: PayloadAction<number>) {
      state.dailyGoal = action.payload;
    },

    saveDay(state, action: PayloadAction<{ date: string; record: DayRecord}>) {
      state.days[action.payload.date] = action.payload.record
    },

    loadDemoData(state) {
      state.days = buildDemoDays();
    },

    clearSteps(state) {
      state.days = {};
    }
  }
});

export const { setDailyGoal, saveDay, loadDemoData, clearSteps } = stepsSlice.actions;
export default stepsSlice.reducer; 