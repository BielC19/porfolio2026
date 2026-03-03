import { useState, useEffect, useCallback } from 'react';
import { fetchWorkflowsStatus } from '../services/api';
import type { WorkflowStatus } from '../types';

const POLLING_INTERVAL_MS = 30_000; // refresh every 30 s

interface UseWorkflowsStatusReturn {
    workflows: WorkflowStatus[];
    loading: boolean;
    error: string | null;
    lastUpdated: Date | null;
    refetch: () => void;
}

export function useWorkflowsStatus(): UseWorkflowsStatusReturn {
    const [workflows, setWorkflows] = useState<WorkflowStatus[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

    const load = useCallback(async () => {
        setLoading(true);
        setError(null);
        const result = await fetchWorkflowsStatus();
        if (result.ok) {
            setWorkflows(result.data);
            setLastUpdated(new Date());
        } else {
            setError(result.error);
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        load();
        const interval = setInterval(load, POLLING_INTERVAL_MS);
        return () => clearInterval(interval);
    }, [load]);

    return { workflows, loading, error, lastUpdated, refetch: load };
}
