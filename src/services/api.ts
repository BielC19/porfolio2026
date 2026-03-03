import type { Project, WorkflowStatus, QuoteRequest, ApiResult } from '../types';

// ─── Webhook URLs from environment variables ──────────────────────────────────
// Define these in your .env.local file (never commit secrets to git).
const N8N_PROJECTS_URL = import.meta.env.VITE_N8N_PROJECTS_URL as string;
const N8N_WORKFLOWS_URL = import.meta.env.VITE_N8N_WORKFLOWS_URL as string;
const N8N_QUOTE_URL = import.meta.env.VITE_N8N_QUOTE_URL as string;

// ─── Generic fetch helper ────────────────────────────────────────────────────
async function apiFetch<T>(
    url: string,
    options?: RequestInit,
): Promise<ApiResult<T>> {
    try {
        const response = await fetch(url, {
            headers: { 'Content-Type': 'application/json' },
            ...options,
        });

        if (!response.ok) {
            const errorText = await response.text().catch(() => response.statusText);
            return { ok: false, error: `HTTP ${response.status}: ${errorText}` };
        }

        const data: T = await response.json();
        return { ok: true, data };
    } catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown network error';
        return { ok: false, error: message };
    }
}

// ─── Public API functions ────────────────────────────────────────────────────

/**
 * Fetches the list of portfolio projects from Google Sheets via n8n.
 * Trigger URL: VITE_N8N_PROJECTS_URL
 */
export async function fetchProjects(): Promise<ApiResult<Project[]>> {
    return apiFetch<Project[]>(N8N_PROJECTS_URL);
}

/**
 * Fetches the current status of all n8n workflows.
 * Trigger URL: VITE_N8N_WORKFLOWS_URL
 */
export async function fetchWorkflowsStatus(): Promise<ApiResult<WorkflowStatus[]>> {
    return apiFetch<WorkflowStatus[]>(N8N_WORKFLOWS_URL);
}

/**
 * Submits a quote request to n8n, which will route it via email / CRM.
 * Trigger URL: VITE_N8N_QUOTE_URL
 */
export async function submitQuoteRequest(
    data: QuoteRequest,
): Promise<ApiResult<{ missatge: string }>> {
    return apiFetch<{ missatge: string }>(N8N_QUOTE_URL, {
        method: 'POST',
        body: JSON.stringify(data),
    });
}
