import { RemindMe, type RemindMeOption } from './index';

// Test data: replace with your own content. The component only needs the shape.
const options: RemindMeOption[] = [
    { value: 5, label: 'in 5 minutes' },
    { value: 10, label: 'in 10 minutes' },
    { value: 15, label: 'in 15 minutes' },
    { value: 20, label: 'in 20 minutes' },
    { value: 30, label: 'in 30 minutes' },
    { value: 45, label: 'in 45 minutes' },
    { value: 60, label: 'in 1 hour' },
    { value: 90, label: 'in 1½ hours' },
    { value: 120, label: 'in 2 hours' },
    { value: 180, label: 'in 3 hours' },
    { value: 240, label: 'in 4 hours' },
];

const Demo = () => (
    <div className="rounded-card border border-border bg-surface-raised p-6">
        <div className="mx-auto w-full max-w-[444px]">
            <RemindMe
                options={options}
                title="Remind me"
                subtitle="Call the plumber back"
                atLabel="At"
                hint="open it and scroll"
                defaultValue={15}
                locale="en-GB"
            />
        </div>
    </div>
);

export default Demo;
