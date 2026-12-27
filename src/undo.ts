export type UndoStack = { push: (undo: () => void) => void; pop: () => boolean };

export function createUndo(limit = 40): UndoStack {
  const steps: (() => void)[] = [];
  return {
    push(undo) {
      steps.push(undo);
      if (steps.length > limit) steps.shift();
    },
    pop() {
      const step = steps.pop();
      if (!step) return false;
      step();
      return true;
    },
  };
}