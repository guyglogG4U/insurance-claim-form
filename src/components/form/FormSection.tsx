"use client";

interface FormSectionProps {
  title: string;
  description?: string;
  children: React.ReactNode;
}

export default function FormSection({
  title,
  description,
  children,
}: FormSectionProps) {
  return (
    <div className="flex flex-col gap-5 pb-6 mb-6 border-b border-gray-100 last:border-b-0 last:mb-0 last:pb-0">
      <div>
        <h3 className="text-lg font-semibold text-primary-800">{title}</h3>
        {description && (
          <p className="text-sm text-gray-500 mt-1">{description}</p>
        )}
      </div>
      <div className="flex flex-col gap-5">{children}</div>
    </div>
  );
}
