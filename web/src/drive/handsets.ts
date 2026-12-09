import type { RemoteHandset, RemotePairing, RemoteProtocol, RemoteStatus } from "../api/types";

/**
 * Handsets the user may want to pair again with a new code. A handset takes no code
 * while it is paired, so it has to be unpaired first. LongFred is left out: it
 * replaces its own pairing.
 */
export function repairable(status: RemoteStatus, protocol: RemoteProtocol): RemoteHandset[] {
  return status.handsets.filter((h) => h.protocol === protocol && !h.uuid);
}

/**
 * Whether the code on the screen has paired a handset. The user may have others, so
 * being paired says nothing by itself.
 */
export function codeWasUsed(pairing: RemotePairing, status: RemoteStatus): boolean {
  if (status.pendingPairing?.createdAt === pairing.createdAt) return false;
  return status.handsets.some((h) => h.byCode && (h.pairedAt ?? 0) >= pairing.createdAt);
}

export function handsetName(h: RemoteHandset): string {
  const id = h.clientKey.slice(h.clientKey.indexOf(":") + 1);
  return h.name ? `${h.name} (${h.ip ?? id})` : id;
}
