import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface RewardsState {
  unlocked: Record<string ,string>;
};

const initialState: RewardsState = { unlocked: {} };

const rewardsSlice = createSlice({
  name: 'rewards',
  initialState,
  reducers: {
    unlockMany(state, action: PayloadAction<{ ids: string[], date: string }>) {
      action.payload.ids.forEach(id => {
        if(!state.unlocked[id]) state.unlocked[id] = action.payload.date;
      })
    },

    resetRewards(state) {
      state.unlocked = {};
    },
  },
});

export const { unlockMany, resetRewards } = rewardsSlice.actions;
export default rewardsSlice.reducer;