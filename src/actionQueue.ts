// A queue belongs to one resident. Tickets order competing requests across
// residents, but later steps never reserve resources before they are ready.
export const LIMIT = 8;
// Game milliseconds a step waits for a busy resource.
export const PATIENCE = 30000;
export type Outcome = "started" | "wait" | "skip" | "done";
type Entry<T> = { command: T; ticket: number };
export function actionQueue<T>() {
  const entries: Entry<T>[] = [];
  let running = false,
    since: number | undefined;
  function remove(index: number) {
    if (index < 0 || index >= entries.length) return;
    entries.splice(index, 1);
    if (index === 0) {
      running = false;
      since = undefined;
    }
  }
  return {
    get list(): readonly Entry<T>[] {
      return entries;
    },
    get active() {
      return running;
    },
    get waiting() {
      return since !== undefined;
    },
    get ticket() {
      return entries[0]?.ticket ?? Infinity;
    },
    append(batch: T[], ticket: number) {
      if (!batch.length || entries.length + batch.length > LIMIT) return false;
      batch.forEach((command, i) =>
        entries.push({ command, ticket: ticket + i }),
      );
      return true;
    },
    remove,
    // Removes every order that matches. Reports whether the running one went.
    drop(match: (command: T) => boolean) {
      let head = false;
      for (let i = entries.length - 1; i >= 0; i--) {
        if (!match(entries[i].command)) continue;
        if (i === 0) head = running;
        remove(i);
      }
      return head;
    },
    // After a reload the first order is already running again.
    resume() {
      if (!entries.length) return;
      running = true;
      since = undefined;
    },
    clear() {
      remove(0);
      entries.length = 0;
    },
    // Called only while simulation time advances. The engine owns the
    // current walk/interaction and applies effects only on completion.
    // While someone sleeps the timeout does not run. It starts afterwards.
    tick(
      now: number,
      busy: boolean,
      start: (command: T) => Outcome,
      sleeper = false,
    ) {
      if (busy || !entries.length) return;
      if (running) {
        remove(0);
        return "finished";
      }
      const result = start(entries[0].command);
      if (result === "wait") {
        if (sleeper) since = now;
        since ??= now;
        if (now - since < PATIENCE) {
          return "wait";
        }
        remove(0);
        return "skip";
      }
      if (result === "started") {
        running = true;
        since = undefined;
      } else remove(0);
      return result;
    },
  };
}

// Process only residents with orders. A waiting resident must get a chance
// to claim the released resource before autonomous decisions run.
export function ordered<T extends { queue: { ticket: number } }>(
  residents: T[],
) {
  return residents
    .filter((p) => Number.isFinite(p.queue.ticket))
    .sort((a, b) => a.queue.ticket - b.queue.ticket);
}

// Reinsert a newly exposed head in ticket order within this same frame.
// Waiting, busy and newly started commands retain their ticket, so none
// of them is polled twice before the next frame.
export function* readyOrders<T extends { queue: { ticket: number } }>(
  residents: T[],
) {
  const ready = ordered(residents);
  while (ready.length) {
    const p = ready.shift()!;
    const ticket = p.queue.ticket;
    yield p;
    if (Number.isFinite(p.queue.ticket) && p.queue.ticket !== ticket) {
      ready.push(p);
      ready.sort((a, b) => a.queue.ticket - b.queue.ticket);
    }
  }
}
