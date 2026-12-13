import { useEffect, useMemo } from 'react';
import {
  buildRewardState,
  buildRewardStats,
  selectUnlocked,
  type RewardState,
} from '../components/rewards/rewardsSelector';
import {
  selectDays,
  selectGoal,
  selectStepLengthCm,
} from '../components/steps/stepsSelectors'

import { todayKey } from '../utils/format';
import { useAppDispatch, useAppSelector } from './CustomReduxHook';
import { unlockMany } from '../redux/slices/rewardsSlice';

export const useRewards = (): RewardState => {
  const dispatch = useAppDispatch();
  const days = useAppSelector(selectDays);
  const goal = useAppSelector(selectGoal);
  const stepLengthCm = useAppSelector(selectStepLengthCm);
  const unlocked = useAppSelector(selectUnlocked);

  const state = useMemo(() => {
    const stats = buildRewardStats(days, goal, stepLengthCm);
    return buildRewardState(stats, unlocked);
  }, [days, goal, stepLengthCm, unlocked]);

  useEffect(() => {
    if (state.newlyMet.length > 0) {
      dispatch(unlockMany({ ids: state.newlyMet, date: todayKey() }));
    }
  }, [state.newlyMet, dispatch]);

  return state; // this line is what makes the hook return something
};