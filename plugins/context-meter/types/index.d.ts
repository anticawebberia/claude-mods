export type Limit = { kind: string; percentUsed: number; resetsAt?: string }

export type Meter = {
  tokens: number | null
  window: number
  percent: number | null
  usd: number | null
  limits?: Limit[]
}

declare module 'claude-code' {
  interface PluginState {
    'context-meter': { meter: Meter | null }
  }
}
