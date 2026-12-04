import { WeekTasks, type WeekTask, type WeekTaskOption } from './index';

// Test data: replace with your own content. The component only needs the shape.
const tasks: WeekTask[] = [
    { id: 'launch-post', title: 'Draft the launch post', status: 'doing' },
    { id: 'date-picker', title: 'Fix the date picker on Safari', status: 'review' },
    { id: 'demo-video', title: 'Record the demo video', status: 'todo' },
    { id: 'support-inbox', title: 'Answer the support inbox', status: 'todo' },
    { id: 'venue', title: 'Book the venue', status: 'done' },
];

const statusOptions: WeekTaskOption[] = [
    { value: 'todo', label: 'To do', description: 'Not started' },
    { value: 'doing', label: 'In progress', description: 'Someone is on it' },
    { value: 'review', label: 'In review', description: 'Waiting for a look' },
    { value: 'done', label: 'Done', description: 'Finished' },
];

const Demo = () => (
    <div className="rounded-card border border-border bg-surface-raised p-6">
        <div className="mx-auto w-full max-w-[444px]">
            <WeekTasks
                tasks={tasks}
                statusOptions={statusOptions}
                title="This week"
                subtitle="Mark a task done and it moves down."
                progressLabel="{done} of {total} done"
            />
        </div>
    </div>
);

export default Demo;
