import React, { useLayoutEffect, useRef } from 'react';

interface ReferenceModalProps {
  label: string;
  entityId?: string;
  testId?: string;
  onClose: () => void;
  children: React.ReactNode;
  wide?: boolean;
}

/** Native modal top layer makes the document outside the reference inert. */
export function ReferenceModal({ label, entityId, testId, onClose, children, wide }: ReferenceModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!node.open) node.showModal();
    const initial = node.querySelector<HTMLElement>('[data-reference-close]');
    initial?.focus({ preventScroll: true });
    return () => {
      if (node.open) node.close();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      data-reference-detail={entityId ? "" : undefined}
      data-reference-id={entityId}
      data-testid={testId}
      className={`fixed inset-0 m-auto w-[calc(100%-2rem)] ${wide ? 'max-w-3xl' : 'max-w-2xl'} max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain rounded-xl border border-[#E5E1D9] bg-white p-0 shadow-2xl dark:border-[#2C313E] dark:bg-[#1A1D24] backdrop:bg-black/50`}
      onClose={(event) => { if (!event.currentTarget.open) onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) ref.current?.close(); }}
    >
      <div className="min-w-0 p-4 sm:p-6">{children}</div>
    </dialog>
  );
}
