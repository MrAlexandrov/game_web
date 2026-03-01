export type Role = 'player' | 'spectator' | 'host' | 'display'

export const ROLE_LABELS: Record<Role, string> = {
  player: 'Player',
  spectator: 'Spectator',
  host: 'Host',
  display: 'Display (TV)',
}
