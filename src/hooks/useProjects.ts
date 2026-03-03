import { useState, useEffect } from 'react';
import { fetchProjects } from '../services/api';
import type { Project } from '../types';

interface UseProjectsReturn {
    projects: Project[];
    loading: boolean;
    error: string | null;
    refetch: () => void;
}

export function useProjects(): UseProjectsReturn {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [tick, setTick] = useState(0);

    useEffect(() => {
        let cancelled = false;
        setLoading(true);
        setError(null);

        fetchProjects().then((result) => {
            if (cancelled) return;
            if (result.ok) {
                setProjects(result.data);
            } else {
                setError(result.error);
            }
            setLoading(false);
        });

        return () => { cancelled = true; };
    }, [tick]);

    return {
        projects,
        loading,
        error,
        refetch: () => setTick((t) => t + 1),
    };
}
