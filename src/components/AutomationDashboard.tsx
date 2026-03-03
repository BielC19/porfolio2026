import './AutomationDashboard.css';
import { useWorkflowsStatus } from '../hooks/useWorkflowsStatus';
import type { WorkflowStatus } from '../types';

function StatusBadge({ active }: { active: boolean }) {
    return (
        <span className="status-badge">
            <span className={`status-badge__dot status-badge__dot--${active ? 'active' : 'inactive'}`} />
            <span className={`status-badge__label status-badge__label--${active ? 'active' : 'inactive'}`}>
                {active ? 'Actiu' : 'Inactiu'}
            </span>
        </span>
    );
}

function WorkflowWidget({ workflow }: { workflow: WorkflowStatus }) {
    const barWidth = `${Math.min(workflow.execucions_avui, 100)}%`;
    return (
        <div className={`widget${workflow.actiu ? '' : ' widget--inactive'}`}>
            <div className="widget__header">
                <p className="widget__name">{workflow.nom}</p>
                <StatusBadge active={workflow.actiu} />
            </div>
            <div className="widget__count">
                <span className="widget__count-number">
                    {workflow.execucions_avui.toLocaleString('ca-ES')}
                </span>
                <span className="widget__count-label">exec. avui</span>
            </div>
            <div className="widget__bar">
                <div
                    className={`widget__bar-fill${workflow.actiu ? '' : ' widget__bar-fill--inactive'}`}
                    style={{ width: barWidth }}
                />
            </div>
        </div>
    );
}

function SkeletonWidget() {
    return (
        <div className="widget-skeleton">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div className="widget-skeleton__line widget-skeleton__line--w2" />
                <div className="widget-skeleton__line widget-skeleton__line--w1" />
            </div>
            <div className="widget-skeleton__line" style={{ width: '40%', height: '1.75rem' }} />
            <div className="widget-skeleton__bar" />
        </div>
    );
}

export default function AutomationDashboard() {
    const { workflows, loading, error, lastUpdated, refetch } = useWorkflowsStatus();

    const activeCount = workflows.filter((w) => w.actiu).length;
    const totalExecs = workflows.reduce((acc, w) => acc + w.execucions_avui, 0);

    const kpis = [
        { label: 'Workflows totals', value: workflows.length, accent: false },
        { label: 'Workflows actius', value: activeCount, accent: true },
        { label: 'Execucions avui', value: totalExecs.toLocaleString('ca-ES'), accent: false },
    ];

    return (
        <section>
            <div className="dashboard__header">
                <div>
                    <span className="section-eyebrow">Sistema n8n</span>
                    <h2 className="section-title">Quadre de comandament</h2>
                    <p className="section-subtitle">Estat en temps real dels workflows d'automatització actius.</p>
                </div>

                <div className="dashboard__meta">
                    {lastUpdated && (
                        <p className="dashboard__timestamp">
                            Actualitzat:{' '}
                            <span>{lastUpdated.toLocaleTimeString('ca-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
                        </p>
                    )}
                    <button
                        className={`dashboard__refresh${loading ? ' dashboard__refresh--spinning' : ''}`}
                        onClick={refetch}
                        disabled={loading}
                        aria-label="Refresca estat"
                    >
                        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                    </button>
                </div>
            </div>

            {!loading && !error && workflows.length > 0 && (
                <div className="kpi-bar">
                    {kpis.map(({ label, value, accent }) => (
                        <div key={label} className="kpi">
                            <span className={`kpi__value${accent ? ' kpi__value--accent' : ''}`}>{value}</span>
                            <span className="kpi__label">{label}</span>
                        </div>
                    ))}
                </div>
            )}

            {error && (
                <div className="dashboard__error">
                    <svg className="dashboard__error-icon" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                        <p className="dashboard__error-title">Error de connexió</p>
                        <p className="dashboard__error-msg">{error}</p>
                    </div>
                    <button className="dashboard__error-retry" onClick={refetch}>Reintentar</button>
                </div>
            )}

            <div className="workflows">
                {loading && Array.from({ length: 4 }).map((_, i) => <SkeletonWidget key={i} />)}

                {!loading && !error && workflows.map((wf) => <WorkflowWidget key={wf.id} workflow={wf} />)}

                {!loading && !error && workflows.length === 0 && (
                    <p className="dashboard__empty">No hi ha workflows configurats.</p>
                )}
            </div>
        </section>
    );
}
