'use client';

import { useContext } from 'react';
import { UserActivityContext } from '@/context/user-activity-context';

export const useUserActivity = () => {
  const context = useContext(UserActivityContext);
  if (context === undefined) {
    throw new Error('useUserActivity must be used within a UserActivityProvider');
  }
  return context;
};
