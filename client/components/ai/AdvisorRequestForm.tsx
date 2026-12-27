'use client';

import {useEffect, useId, useRef, useState, type FormEvent} from 'react';
import {LoaderCircle, Pencil, Sparkles} from 'lucide-react';

import GeneratedRecommendationContent from '@/components/ai/GeneratedRecommendationContent';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {AI_INPUT_LIMIT, advisorTools, type AdvisorInputs, type VehicleAdvisorTool} from '@/lib/ai-advisor';
import {getErrorMessage} from '@/lib/errors';
import AiService from '@/services/ai.service';
import type {GeneratedRecommendation} from '@/types/ai';

type Props = {tool: 'recommend-car'; carId?: never} | {tool: VehicleAdvisorTool; carId: string};

const vehicleRequests = {
    'build-plan': (id: string, {budget, goal}: AdvisorInputs) => AiService.buildPlan(id, {budget, goal}),
    'next-upgrade': (id: string, {budget, goal}: AdvisorInputs) => AiService.nextUpgrade(id, {budget, goal}),
    'build-review': (id: string, {goal}: AdvisorInputs) => AiService.buildReview(id, {goal}),
    'cost-analysis': (id: string, {budget, goal}: AdvisorInputs) => AiService.costAnalysis(id, {budget, goal}),
};

const textFieldStyle = 'w-full rounded-lg border border-input bg-background/70 px-3 text-base md:text-sm';
const emptyInputs: AdvisorInputs = {budget: '', fuel: '', use: '', goal: ''};

export default function AdvisorRequestForm(props: Props) {
    const config = advisorTools[props.tool];
    const historyHref = props.tool === 'recommend-car' ? '/ai/history' : `/garage/${props.carId}/ai-history`;
    const formId = useId();
    const resultHeading = useRef<HTMLHeadingElement>(null);
    const formHeading = useRef<HTMLHeadingElement>(null);
    const [values, setValues] = useState(emptyInputs);
    const [errors, setErrors] = useState<Partial<AdvisorInputs>>({});
    const [requestError, setRequestError] = useState<string>();
    const [pending, setPending] = useState(false);
    const [result, setResult] = useState<GeneratedRecommendation | null>(null);

    useEffect(() => {
        if (result) resultHeading.current?.focus();
    }, [result]);

    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (pending) return;

        const inputs = {
            budget: values.budget.trim(),
            fuel: values.fuel.trim(),
            use: values.use.trim(),
            goal: values.goal.trim(),
        };
        const invalidFields: Partial<AdvisorInputs> = {};
        for (const field of config.fields) {
            const value = inputs[field.name];
            if (!value) invalidFields[field.name] = field.requiredMessage;
            else if (value.length > AI_INPUT_LIMIT) invalidFields[field.name] = `Use up to ${AI_INPUT_LIMIT} characters`;
        }
        setErrors(invalidFields);
        setRequestError(undefined);
        const firstError = config.fields.find(({name}) => invalidFields[name]);
        if (firstError) {
            const input = event.currentTarget.elements.namedItem(firstError.name);
            if (input instanceof HTMLElement) input.focus();
            return;
        }

        setPending(true);
        try {
            const recommendation = props.tool === 'recommend-car'
                ? await AiService.recommendCar({budget: inputs.budget, fuel: inputs.fuel, use: inputs.use})
                : await vehicleRequests[props.tool](props.carId, inputs);
            setResult(recommendation);
        } catch (error) {
            setRequestError(getErrorMessage(error));
        } finally {
            setPending(false);
        }
    }

    return (
        <>
            <div hidden={Boolean(result)}>
                <h2 ref={formHeading} tabIndex={-1} className="section-title outline-none">{config.formTitle}</h2>
                <form noValidate onSubmit={submit} className="mt-5 space-y-5">
                    <fieldset disabled={pending} className="space-y-4">
                        {config.fields.map((field) => {
                            const id = `${formId}-${field.name}`;
                            const error = errors[field.name];
                            const inputProps = {
                                id,
                                name: field.name,
                                value: values[field.name],
                                placeholder: field.placeholder,
                                maxLength: AI_INPUT_LIMIT,
                                required: true,
                                'aria-invalid': Boolean(error),
                                'aria-describedby': `${id}-count${error ? ` ${id}-error` : ''}`,
                                onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
                                    const value = event.target.value;
                                    setValues((current) => ({...current, [field.name]: value}));
                                    if (error) setErrors((current) => ({...current, [field.name]: undefined}));
                                },
                            };
                            return (
                                <div key={field.name} className="space-y-2">
                                    <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                                        <Label htmlFor={id}>{field.label}</Label>
                                        <span id={`${id}-count`} className="caption tabular-nums">
                                            {values[field.name].length} / {AI_INPUT_LIMIT}
                                        </span>
                                    </div>
                                    {('multiline' in field && field.multiline) ? (
                                        <textarea {...inputProps} rows={5} className={`${textFieldStyle} keyboard-focus min-h-28 resize-y py-3 disabled:opacity-60`} />
                                    ) : (
                                        <Input {...inputProps} className={`${textFieldStyle} h-11`} />
                                    )}
                                    {error ? <p id={`${id}-error`} role="alert" className="text-sm text-destructive">{error}</p> : null}
                                </div>
                            );
                        })}
                    </fieldset>
                    {requestError ? (
                        <div role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm">
                            <p className="font-semibold">Could not generate advice</p>
                            <p className="mt-1 text-muted-foreground [overflow-wrap:anywhere]">{requestError}</p>
                        </div>
                    ) : null}
                    <Button type="submit" size="lg" disabled={pending} className="min-h-11 w-full whitespace-normal sm:w-auto">
                        {pending ? <LoaderCircle className="size-4 animate-spin motion-reduce:animate-none" aria-hidden="true" /> : <Sparkles className="size-4" aria-hidden="true" />}
                        {pending ? 'Generating advice…' : config.submitLabel}
                    </Button>
                    {pending ? <p role="status" className="caption">Generation can take several seconds. Keep this page open.</p> : null}
                </form>
            </div>

            {result ? (
                <div>
                    <h2 ref={resultHeading} tabIndex={-1} className="section-title outline-none">{config.resultTitle}</h2>
                    <GeneratedRecommendationContent content={result.content} historyHref={historyHref} />
                    <Button type="button" variant="outline" className="mt-4 h-11" onClick={() => {
                        setResult(null);
                        requestAnimationFrame(() => formHeading.current?.focus());
                    }}>
                        <Pencil className="size-4" aria-hidden="true" />
                        Edit request
                    </Button>
                </div>
            ) : null}
        </>
    );
}
