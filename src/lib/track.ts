type Gtag = (command: "event", name: string, params?: Record<string, string | number>) => void;

/** Envoie un événement à Google Analytics s'il est chargé. */
export function track(name: string, params?: Record<string, string | number>) {
  (window as unknown as { gtag?: Gtag }).gtag?.("event", name, params);
}
