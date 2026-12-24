import { Cpu, Gauge } from 'lucide-react';
import { RadioCards } from '@/components/ui/RadioCards';
import { TextArea } from '@/components/ui/FormField';
import { AttachedFiles } from '@/features/submission/AttachedFiles';
import { FILE_KIND_OPTIONS, type FileKind, type FileType, type StepProps } from '@/features/submission/types';

export function FileTypeStep({ form, errors, update }: StepProps) {
  return (
    <div className="flex flex-col gap-8">
      <RadioCards<FileType>
        legend="Which control unit is this file for?"
        name="fileType"
        value={form.fileType}
        onChange={(value) => update('fileType', value)}
        error={errors.fileType}
        options={[
          { value: 'ECU', label: 'ECU (engine control unit)', icon: <Cpu className="h-5 w-5" aria-hidden="true" /> },
          { value: 'TCU', label: 'TCU (transmission control unit)', icon: <Gauge className="h-5 w-5" aria-hidden="true" /> },
        ]}
      />

      {form.fileType && (
        <>
          <RadioCards<FileKind>
            legend="File type"
            name="fileKind"
            value={form.fileKind}
            onChange={(value) => update('fileKind', value)}
            error={errors.fileKind}
            options={FILE_KIND_OPTIONS}
          />
          <TextArea
            id="readWriteTool"
            label="Tool used to Read/Write"
            placeholder="Required so we know whether to apply checksums in our editor or let your tool calculate them on write"
            value={form.readWriteTool}
            onChange={(event) => update('readWriteTool', event.target.value)}
            error={errors.readWriteTool}
            maxLength={120}
            rows={2}
            className="min-h-0"
          />
        </>
      )}

      <AttachedFiles error={errors.files} />
    </div>
  );
}
