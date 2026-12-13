'use client';

import { useId, useState } from 'react';

// Element care se deschide/închide la apăsare. Conținutul rămâne mereu în HTML (pentru Google),
// dar când e închis nu poate fi accesat cu tastatura sau de cititoarele de ecran (inert).
export default function Disclosure({
  header,
  children,
  className = '',
  buttonClassName = '',
  panelClassName = '',
  icon = 'plus',
}: {
  header: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  buttonClassName?: string;
  panelClassName?: string;
  icon?: 'plus' | 'chevron';
}) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className={className} data-open={open || undefined}>
      {/* Titlul e un h3 care conține butonul (structura recomandată pentru acordeoane accesibile) */}
      <h3 className="m-0">
      <button
        type="button"
        id={`${id}-btn`}
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        onClick={() => setOpen(o => !o)}
        className={`w-full text-left flex items-start justify-between gap-4 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#C6A769] ${buttonClassName}`}
      >
        <span className="flex-1 min-w-0">{header}</span>
        <span aria-hidden="true" className="shrink-0 mt-1 w-6 h-6 flex items-center justify-center text-[#B8952A]">
          {icon === 'plus' ? (
            <svg viewBox="0 0 24 24" className={`w-5 h-5 transition-transform duration-300 ${open ? 'rotate-45' : ''}`} fill="none" stroke="currentColor" strokeWidth={1.2}>
              <path d="M12 5v14M5 12h14" strokeLinecap="round" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className={`w-4 h-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth={1.4}>
              <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </span>
      </button>
      </h3>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-btn`}
        inert={!open}
        className="grid transition-[grid-template-rows,opacity] duration-500 ease-out motion-reduce:transition-none"
        style={{ gridTemplateRows: open ? '1fr' : '0fr', opacity: open ? 1 : 0 }}
      >
        <div className="overflow-hidden">
          <div className={panelClassName}>{children}</div>
        </div>
      </div>
    </div>
  );
}
