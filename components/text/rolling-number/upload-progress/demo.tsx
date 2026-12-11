'use client';

import type { ReactElement } from 'react';
import { UploadProgress } from './index';

// Test data: file name, size, start progress and button text.
export default function UploadProgressDemo(): ReactElement {
    return (
        <div className="mx-auto w-full max-w-[34rem]">
            <UploadProgress
                title="Upload"
                fileName="demo.mov"
                fileMeta="24 MB"
                initialProgress={0.64}
                chunkLabel="Upload chunk"
                doneLabel="Uploaded"
                restartLabel="Restart"
                restartAriaLabel="Restart upload"
            />
        </div>
    );
}
