export interface SessionController {
  getAccessToken: () => string | null;
  refreshAccessToken: () => Promise<string | null>;
  onSessionExpired: () => void;
}

let controller: SessionController | null = null;

export function registerSessionController(next: SessionController): void {
  controller = next;
}

export function getSessionController(): SessionController | null {
  return controller;
}
