import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

const API_BASE_URL = '/api/rules';

const getAuthToken = () => {
  try {
    const authStorage = localStorage.getItem('auth-storage');
    if (authStorage) {
      const parsed = JSON.parse(authStorage);
      return parsed?.state?.token || '';
    }
  } catch (e) {
    console.error('Failed to parse auth token', e);
  }
  return '';
};

export const useGetRule = (ruleType, className, ruleName, rulesetId) => {
  return useQuery({
    queryKey: ['rule', ruleType, className, ruleName, rulesetId],
    queryFn: async () => {
      if (!ruleType || !className || !ruleName || !rulesetId) return null;
      
      const res = await fetch(`${API_BASE_URL}/${ruleType}/${className}/${ruleName}?rulesetId=${rulesetId}`, {
        headers: {
          'Authorization': `Bearer ${getAuthToken()}`
        }
      });
      
      if (!res.ok) {
        if (res.status === 404) return null; // It's okay if a rule doesn't exist yet (creating new)
        throw new Error(`Failed to fetch rule: ${res.statusText}`);
      }
      return res.json();
    },
    enabled: !!(ruleType && className && ruleName && rulesetId)
  });
};

export const useSaveRule = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (rulePayload) => {
      const res = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getAuthToken()}`
        },
        body: JSON.stringify(rulePayload),
      });
      
      if (!res.ok) {
        throw new Error(`Failed to save rule: ${res.statusText}`);
      }
      return res.json();
    },
    onSuccess: (data, variables) => {
      // Invalidate the rule cache so subsequent views fetch the fresh data
      queryClient.invalidateQueries({
        queryKey: ['rule', variables.ruleType, variables.className, variables.ruleName, variables.rulesetId]
      });
    }
  });
};
