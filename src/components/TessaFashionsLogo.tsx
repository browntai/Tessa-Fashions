
import type { SVGProps } from 'react';
import { cn } from '@/lib/utils';

export function TessaFashionsLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
      className={cn('text-primary', props.className)}
    >
      <path d="M12 2l4.25 4.25a6 6 0 1 1-8.5 0L12 2z" />
      <path d="M12 22v-8" />
      <path d="M12 8a6 6 0 0 0-6 6h12a6 6 0 0 0-6-6z" />
      <path d="M15.5 11.25a3.5 3.5 0 0 0-7 0" />
    </svg>
  );
}
