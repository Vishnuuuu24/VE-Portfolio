export class NetworkMonitor {
  private onlineCallbacks: Set<() => void>;
  private offlineCallbacks: Set<() => void>;

  constructor() {
    this.onlineCallbacks = new Set();
    this.offlineCallbacks = new Set();
    
    window.addEventListener('online', () => this.handleOnline());
    window.addEventListener('offline', () => this.handleOffline());
  }

  isOnline(): boolean {
    return navigator.onLine;
  }

  onOnline(callback: () => void): void {
    this.onlineCallbacks.add(callback);
  }

  onOffline(callback: () => void): void {
    this.offlineCallbacks.add(callback);
  }

  private handleOnline(): void {
    this.onlineCallbacks.forEach(callback => callback());
  }

  private handleOffline(): void {
    this.offlineCallbacks.forEach(callback => callback());
  }
}