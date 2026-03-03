// ─── Project ─────────────────────────────────────────────────────────────────
// Represents a portfolio project, loaded from Google Sheets via n8n webhook.
export interface Project {
    id: string;
    titol: string;               // Title
    descripcio: string;          // Description
    url_imatge: string;          // Image URL
    url_web: string;             // Live project URL
    tecnologies: string[];       // e.g. ["React", "TypeScript", "n8n"]
}

// ─── WorkflowStatus ──────────────────────────────────────────────────────────
// Represents the live status of an n8n workflow.
export interface WorkflowStatus {
    id: string;
    nom: string;                 // Workflow name
    actiu: boolean;              // Whether the workflow is active
    execucions_avui: number;     // Number of executions today
}

// ─── QuoteRequest ────────────────────────────────────────────────────────────
// Payload sent when a visitor requests a quote.
export interface QuoteRequest {
    nom: string;                 // Full name
    email: string;               // Contact e-mail
    serveis_escollits: string[]; // Selected services, e.g. ["n8n", "web"]
    missatge: string;            // Free-text message
}

// ─── API Response wrappers (optional, but handy) ─────────────────────────────
export interface ApiSuccess<T> {
    ok: true;
    data: T;
}

export interface ApiError {
    ok: false;
    error: string;
}

export type ApiResult<T> = ApiSuccess<T> | ApiError;
