import { createTask, updateTaskTitle } from '../taskUtils';

describe('updateTaskTitle', () => {
  test('leerer Titel wird abgelehnt, ein neuer Titel wird getrimmt übernommen', () => {
    const task = createTask('Einkaufen', 1)!;

    // leerer oder nur aus Leerzeichen bestehender Titel -> null
    expect(updateTaskTitle(task, '')).toBeNull();
    expect(updateTaskTitle(task, '   ')).toBeNull();

    // gültiger Titel wird ohne Leerzeichen übernommen
    const updated = updateTaskTitle(task, '  Lernen  ');
    expect(updated?.title).toBe('Lernen');

    // die ursprüngliche Aufgabe bleibt unverändert
    expect(task.title).toBe('Einkaufen');
  });
});
