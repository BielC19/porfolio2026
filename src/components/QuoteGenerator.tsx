import './QuoteGenerator.css';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';
import { submitQuoteRequest } from '../services/api';

const SERVICES = [
    { id: 'web_corporativa', label: 'Web Corporativa' },
    { id: 'ecommerce', label: 'E-commerce' },
    { id: 'automatitzacio_n8n', label: 'Automatització n8n' },
    { id: 'manteniment', label: 'Manteniment' },
] as const;

const schema = z.object({
    nom: z.string().min(2, 'El nom ha de tenir almenys 2 caràcters'),
    email: z.string().email('Introdueix un email vàlid'),
    serveis: z.array(z.string()).min(1, 'Selecciona almenys un servei'),
    missatge: z.string().min(10, 'El missatge ha de tenir almenys 10 caràcters'),
});

type FormValues = z.infer<typeof schema>;
type Status = 'idle' | 'submitting' | 'success' | 'error';

function SuccessState({ onReset }: { onReset: () => void }) {
    return (
        <div className="quote__success">
            <div className="quote__success-icon">
                <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
            </div>
            <h3 className="quote__success-title">Sol·licitud enviada!</h3>
            <p className="quote__success-body">
                Gràcies per contactar-nos. <strong>n8n</strong> ja ha rebut la teva petició
                i t'enviarà el pressupost en PDF al teu email molt aviat.
            </p>
            <p className="quote__success-note">⚙️ El workflow d'automatització l'està generant ara mateix.</p>
            <button className="quote__success-reset" onClick={onReset}>
                Enviar una altra sol·licitud
            </button>
        </div>
    );
}

export default function QuoteGenerator() {
    const [status, setStatus] = useState<Status>('idle');
    const [submitError, setSubmitError] = useState<string | null>(null);

    const { register, handleSubmit, reset, formState: { errors }, watch } = useForm<FormValues>({
        resolver: zodResolver(schema),
        defaultValues: { serveis: [] },
    });

    const selectedServices = watch('serveis') as string[];
    const isSubmitting = status === 'submitting';

    const onSubmit = async (data: FormValues) => {
        setStatus('submitting');
        setSubmitError(null);
        const result = await submitQuoteRequest({
            nom: data.nom,
            email: data.email,
            serveis_escollits: data.serveis,
            missatge: data.missatge,
        });
        result.ok ? setStatus('success') : (setStatus('error'), setSubmitError(result.error));
    };

    const handleReset = () => { reset(); setStatus('idle'); setSubmitError(null); };

    return (
        <section>
            <div className="quote__header">
                <span className="section-eyebrow">Pressupost</span>
                <h2 className="section-title">Sol·licita un pressupost</h2>
                <p className="section-subtitle">
                    n8n generarà i t'enviarà un PDF de pressupost personalitzat automàticament.
                </p>
            </div>

            <div className="quote__card">
                {status === 'success' ? (
                    <SuccessState onReset={handleReset} />
                ) : (
                    <form className="quote__form" onSubmit={handleSubmit(onSubmit)} noValidate>

                        {/* Nom */}
                        <div className="field">
                            <label htmlFor="nom" className="field__label">
                                Nom complet <span>*</span>
                            </label>
                            <input
                                id="nom"
                                type="text"
                                autoComplete="name"
                                placeholder="Biel Costa"
                                disabled={isSubmitting}
                                {...register('nom')}
                                className={`field__input${errors.nom ? ' field__input--error' : ''}`}
                            />
                            {errors.nom && <span className="field-error">{errors.nom.message}</span>}
                        </div>

                        {/* Email */}
                        <div className="field">
                            <label htmlFor="email" className="field__label">
                                Email <span>*</span>
                            </label>
                            <input
                                id="email"
                                type="email"
                                autoComplete="email"
                                placeholder="costasamso@gamil.com"
                                disabled={isSubmitting}
                                {...register('email')}
                                className={`field__input${errors.email ? ' field__input--error' : ''}`}
                            />
                            {errors.email && <span className="field-error">{errors.email.message}</span>}
                        </div>

                        {/* Serveis */}
                        <fieldset className="services">
                            <legend className="services__legend">
                                Què necessites? <span>*</span>
                            </legend>
                            <div className="services__grid">
                                {SERVICES.map(({ id, label }) => {
                                    const checked = selectedServices.includes(id);
                                    return (
                                        <label
                                            key={id}
                                            htmlFor={`serveis-${id}`}
                                            className={[
                                                'service-option',
                                                checked ? 'service-option--checked' : '',
                                                isSubmitting ? 'service-option--disabled' : '',
                                            ].filter(Boolean).join(' ')}
                                        >
                                            <input
                                                id={`serveis-${id}`}
                                                type="checkbox"
                                                value={id}
                                                disabled={isSubmitting}
                                                {...register('serveis')}
                                                className="service-option__input"
                                            />
                                            <span className={`service-option__checkbox${checked ? ' service-option__checkbox--checked' : ''}`}>
                                                {checked && (
                                                    <svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={3}>
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                    </svg>
                                                )}
                                            </span>
                                            <span className="service-option__label">{label}</span>
                                        </label>
                                    );
                                })}
                            </div>
                            {errors.serveis && <span className="field-error">{errors.serveis.message}</span>}
                        </fieldset>

                        {/* Missatge */}
                        <div className="field">
                            <label htmlFor="missatge" className="field__label">
                                Descriu el teu projecte <span>*</span>
                            </label>
                            <textarea
                                id="missatge"
                                rows={4}
                                placeholder="Explica breument quin és el teu projecte, objectius, terminis..."
                                disabled={isSubmitting}
                                {...register('missatge')}
                                className={`field__textarea${errors.missatge ? ' field__textarea--error' : ''}`}
                            />
                            {errors.missatge && <span className="field-error">{errors.missatge.message}</span>}
                        </div>

                        {/* Error de xarxa */}
                        {status === 'error' && submitError && (
                            <div className="quote__error-banner">
                                <svg className="quote__error-banner-icon" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <div>
                                    <p className="quote__error-title">Error en enviar la sol·licitud</p>
                                    <p className="quote__error-msg">{submitError}</p>
                                </div>
                            </div>
                        )}

                        {/* Submit */}
                        <button type="submit" disabled={isSubmitting} className="btn-primary">
                            {isSubmitting ? (
                                <>
                                    <svg className="spinner" fill="none" viewBox="0 0 24 24">
                                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" opacity=".25" />
                                        <path fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" opacity=".75" />
                                    </svg>
                                    Enviant sol·licitud…
                                </>
                            ) : (
                                <>
                                    Sol·licitar pressupost
                                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </>
                            )}
                        </button>

                        <p className="quote__note">⚙️ n8n generarà i enviarà el PDF automàticament al teu email.</p>
                    </form>
                )}
            </div>
        </section>
    );
}
