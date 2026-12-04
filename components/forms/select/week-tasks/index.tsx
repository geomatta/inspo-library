'use client';

import {
    createElement,
    useId,
    useState,
    useSyncExternalStore,
    type ChangeEvent,
    type CSSProperties,
} from 'react';

import { cn } from '@/styles/utils';

import { ReactiveRuntime } from '../_shared/reactive-runtime';

import { reactiveCss } from './reactive';
import './week-tasks.css';

/** The four statuses the component styles. Labels and descriptions are data. */
export type WeekTaskStatus = 'todo' | 'doing' | 'review' | 'done';

export type WeekTask = {
    id: string;
    title: string;
    status?: WeekTaskStatus;
};

export type WeekTaskOption = {
    value: WeekTaskStatus;
    label: string;
    description: string;
};

export type WeekTasksProps = {
    tasks: WeekTask[];
    statusOptions: WeekTaskOption[];
    title: string;
    subtitle: string;
    /** Progress line template. `{done}` and `{total}` are replaced, for example "{done} of {total} done". */
    progressLabel: string;
    /** Start of each select's accessible name, followed by the task title. */
    statusLabel?: string;
    onStatusChange?: (id: string, status: WeekTaskStatus) => void;
    className?: string;
};

const noopSubscribe = () => () => {};

type StatusSelectProps = {
    taskId: string;
    ariaLabel: string;
    initial: WeekTaskStatus;
    options: WeekTaskOption[];
};

/**
 * The browser fills <selectedcontent> with a clone of the chosen option before
 * React hydrates, so the button renders after hydration only. Server HTML and
 * non-JS browsers get a plain native select.
 */
const StatusSelect = ({ taskId, ariaLabel, initial, options }: StatusSelectProps) => {
    const hydrated = useSyncExternalStore(
        noopSubscribe,
        () => true,
        () => false,
    );
    return (
        <select
            name={`status-${taskId}`}
            data-part="status"
            data-task={taskId}
            aria-label={ariaLabel}
            defaultValue={initial}
        >
            {hydrated && <button type="button">{createElement('selectedcontent')}</button>}
            {options.map((option, index) => (
                <option
                    key={option.value}
                    value={option.value}
                    style={{ '--wt-i': index } as CSSProperties}
                >
                    <span data-part="dot" data-status={option.value} aria-hidden="true" />
                    <span data-part="text">
                        {option.label}
                        <span data-part="sep"> - </span>
                        <span data-part="desc">{option.description}</span>
                    </span>
                </option>
            ))}
        </select>
    );
};

export const WeekTasks = ({
    tasks,
    statusOptions,
    title,
    subtitle,
    progressLabel,
    statusLabel = 'Status',
    onStatusChange,
    className,
}: WeekTasksProps) => {
    const uid = useId();
    // Only the progress line needs React: per-row status, sorting, colours and
    // animations are Reactive CSS rules (see reactive.ts).
    const [done, setDone] = useState(
        () => tasks.filter((task) => (task.status ?? 'todo') === 'done').length,
    );
    const total = tasks.length;

    const handleChange = (event: ChangeEvent<HTMLOListElement>) => {
        const select = event.target as unknown as HTMLSelectElement;
        const list = event.currentTarget;
        setDone(
            Array.from(list.querySelectorAll<HTMLSelectElement>('select')).filter(
                (node) => node.value === 'done',
            ).length,
        );
        const id = select.dataset.task;
        if (id) onStatusChange?.(id, select.value as WeekTaskStatus);
    };

    return (
        <article
            data-week-tasks=""
            aria-labelledby={`${uid}-title`}
            className={cn(className)}
            style={{ '--wt-ratio': total ? done / total : 0 } as CSSProperties}
        >
            <ReactiveRuntime />
            <style>{reactiveCss}</style>
            <header data-part="head">
                <h2 id={`${uid}-title`}>{title}</h2>
                <p data-part="sub">{subtitle}</p>
            </header>
            <ol data-part="list" onChange={handleChange}>
                {tasks.map((task) => {
                    const status = task.status ?? 'todo';
                    return (
                        <li
                            key={task.id}
                            data-part="task"
                            data-st={status}
                            data-initial={status}
                        >
                            <span data-part="title">{task.title}</span>
                            <StatusSelect
                                taskId={task.id}
                                ariaLabel={`${statusLabel}: ${task.title}`}
                                initial={status}
                                options={statusOptions}
                            />
                        </li>
                    );
                })}
            </ol>
            <footer data-part="progress">
                <span data-part="count" aria-live="polite">
                    {progressLabel.replace('{done}', String(done)).replace('{total}', String(total))}
                </span>
                <span
                    data-part="meter"
                    role="progressbar"
                    aria-label={title}
                    aria-valuemin={0}
                    aria-valuemax={total}
                    aria-valuenow={done}
                >
                    <i />
                </span>
            </footer>
        </article>
    );
};
