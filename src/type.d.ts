export interface IIpcRenderer {
  sendMessage(channel: string, args: unknown[]): void;
  on(
    channel: string,
    func: (...args: unknown[]) => void
  ): (() => void) | undefined;
  once(channel: string, func: (...args: unknown[]) => void): void;
  call(channel: string, data: any): Promise<any>;
}

export interface IStoreRenderer {
  get: (key: string) => any;
  set: (key: string, val: any) => any;
}

declare global {
  interface Window {
    electron: {
      ipcRenderer: IIpcRenderer;

      store: IStoreRenderer;
    };
  }
}