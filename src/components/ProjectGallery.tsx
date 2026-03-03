import './ProjectGallery.css';

// ─── Les teves dades de projectes ─────────────────────────────────────────────
// Edita aquí per afegir, canviar o treure projectes.
// Quan tinguis el webhook n8n llest, pots substituir PROJECTS per useProjects().
const PROJECTS = [
    {
        id: 'w1',
        titol: 'Can Sici Masia',
        descripcio: 'Negoci de lloguer de la casa rural.',
        url_web: 'https://cansici.com',
        tecnologies: ['React', 'TypeScript', 'Bootstrap', 'n8n'],
    },
    {
        id: 'w2',
        titol: 'Web Reserves Samarretes',
        descripcio: 'Formulari on la gent reserva la seva samarreta.',
        url_web: 'https://bielc19.github.io/web-Formulari/',
        tecnologies: ['React', 'Tailwind CSS', 'n8n'],
    },
    {
        id: 'w3',
        titol: 'Web Tècnic',
        descripcio: 'Per oferir les meves habilitats amb la tecnologia.',
        url_web: 'https://bielc19.github.io/web-tecnic/',
        tecnologies: ['React', 'TypeScript', 'Bootstrap'],
    },
    {
        id: 'w4',
        titol: 'Web Personal Cursos',
        descripcio: 'Per poder oferir els seus cursos.',
        url_web: 'https://localhost:3000',
        tecnologies: ['React', 'Next.js', 'Tailwind CSS'],
    },
];

type Project = typeof PROJECTS[number];

// Genera screenshot automàtic via Microlink (sense API key)
function screenshotUrl(siteUrl: string): string {
    return `https://api.microlink.io/?url=${encodeURIComponent(siteUrl)}&screenshot=true&embed=screenshot.url&colorScheme=light&viewport.width=1280&viewport.height=800`;
}

function ProjectCard({ project }: { project: Project }) {
    return (
        <article className="card" id={project.id}>
            <a
                href={project.url_web}
                target="_blank"
                rel="noopener noreferrer"
                className="card__image-wrapper"
                aria-label={`Obrir ${project.titol}`}
            >
                <img
                    className="card__image"
                    src={screenshotUrl(project.url_web)}
                    alt={`Captura de ${project.titol}`}
                    loading="lazy"
                    onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src =
                            `https://placehold.co/1280x800/e2e8f0/94a3b8?text=${encodeURIComponent(project.titol)}`;
                    }}
                />
                <div className="card__overlay">
                    <span className="card__overlay-label">
                        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                        Veure en viu
                    </span>
                </div>
            </a>

            <div className="card__body">
                <h3 className="card__title">{project.titol}</h3>
                <p className="card__description">{project.descripcio}</p>
                <div className="card__tags">
                    {project.tecnologies.map((tech) => (
                        <span key={tech} className="card__tag">{tech}</span>
                    ))}
                </div>
                <a
                    href={project.url_web}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card__cta"
                >
                    Veure projecte
                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path d="M7 7h10v10" /><path d="M7 17 17 7" />
                    </svg>
                </a>
            </div>
        </article>
    );
}

export default function ProjectGallery() {
    return (
        <section>
            <div className="gallery__header">
                <span className="section-eyebrow">Portafoli</span>
                <h2 className="section-title">Projectes destacats</h2>
                <p className="section-subtitle">Solucions web i automatitzacions lliurades a clients reals.</p>
            </div>

            <div className="gallery__grid">
                {PROJECTS.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
        </section>
    );
}
