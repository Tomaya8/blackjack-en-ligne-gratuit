"use client";

import { useEffect, useRef } from "react";

/** Panneau modal : bas de l'écran sur téléphone, centré sur ordinateur. */
export default function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      className="jeu-sheet"
    >
      <div className="jeu-sheet-in">
        <div className="flex items-center justify-between gap-4 mb-4">
          <h2 className="text-xl font-bold">{title}</h2>
          <button onClick={() => ref.current?.close()} className="min-h-11 px-4 rounded-lg font-semibold border border-gray-300 hover:bg-gray-50">
            Fermer
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
