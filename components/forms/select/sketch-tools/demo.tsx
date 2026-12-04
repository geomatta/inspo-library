import { SketchTools, type SketchTool } from './index';

// Test data: replace with your own content. The component only needs the shape.
const tools: SketchTool[] = [
    { value: 'pencil', label: 'Pencil', color: 'oklch(40% 0.01 260)', width: 2, opacity: 0.85 },
    { value: 'pen', label: 'Pen', color: 'oklch(34% 0.15 262)', width: 3.4 },
    { value: 'marker', label: 'Marker', color: 'oklch(63% 0.21 25)', width: 10 },
    {
        value: 'highlighter',
        label: 'Highlighter',
        color: 'oklch(90% 0.18 105)',
        width: 20,
        opacity: 0.8,
        cap: 'butt',
    },
    { value: 'chalk', label: 'Chalk', color: 'oklch(58% 0.03 250)', width: 7, dash: '0.5 8' },
];

const Demo = () => (
    <div className="rounded-card border border-border bg-surface-raised p-6">
        <div className="mx-auto w-full max-w-[444px]">
            <SketchTools
                tools={tools}
                title="Sketch"
                subtitle="Pick a tool and the line draws itself again."
                defaultValue="pen"
            />
        </div>
    </div>
);

export default Demo;
