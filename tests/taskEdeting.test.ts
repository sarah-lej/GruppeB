describe('Aufgaben bearbeiten und abhaken', () => {
  beforeEach(() => {
    // Neue HTML-Struktur für jeden Test
    document.body.innerHTML = `
      <textarea id="taskInput"></textarea>
      <button id="addButton">Aufgabe erstellen</button>
      <ul id="taskList"></ul>

      <input id="newCategory" />
      <button id="btnCreateCategory">Kategorie erstellen</button>
      <ul id="categoryList"></ul>
    `;
    // gespeicherte Daten entfernen
    localStorage.clear();

    // die Anwendung für jeden Test neu laden
    jest.resetModules();
    require('../script.ts');

    // eine Aufgabe anlegen, mit der jeder Test arbeitet
    const input = document.querySelector('#taskInput') as HTMLTextAreaElement;
    const addButton = document.querySelector('#addButton') as HTMLButtonElement;
    input.value = 'Alter Titel';
    addButton.click();
  });

  // Hilfsfunktion: Button in der Aufgabenliste anhand seines Textes finden
  function findButton(text: string): HTMLButtonElement {
    const buttons = Array.from(document.querySelectorAll('#taskList button'));
    return buttons.find((b) => b.textContent === text) as HTMLButtonElement;
  }

  test('Der Titel einer Aufgabe kann bearbeitet und gespeichert werden', () => {
    findButton('Bearbeiten').click();

    // im Bearbeitungsmodus erscheint ein Textfeld mit dem alten Titel
    const editInput = document.querySelector('#taskList input[type="text"]') as HTMLInputElement;
    expect(editInput.value).toBe('Alter Titel');

    editInput.value = '  Neuer Titel  ';
    findButton('Speichern').click();

    // neuer Titel (ohne Leerzeichen) wird angezeigt und gespeichert
    const list = document.querySelector('#taskList');
    expect(list?.textContent).toContain('Neuer Titel');
    expect(list?.textContent).not.toContain('Alter Titel');

    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    expect(tasks[0].title).toBe('Neuer Titel');
  });

  test('Eine Aufgabe kann abgehakt werden und wird durchgestrichen', () => {
    const checkbox = document.querySelector('#taskList input[type="checkbox"]') as HTMLInputElement;

    checkbox.checked = true;
    checkbox.dispatchEvent(new Event('change'));

    // Status wird gespeichert
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    expect(tasks[0].completed).toBe(true);

    // nach dem Neu-Rendern ist der Titel durchgestrichen
    const title = document.querySelector('#taskList span') as HTMLSpanElement;
    expect(title.style.textDecoration).toBe('line-through');
  });
});
