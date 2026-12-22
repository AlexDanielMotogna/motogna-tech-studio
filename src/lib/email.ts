class Html {
  constructor(readonly value: string) {}
}

const entities: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

const render = (value: unknown): string => {
  if (value instanceof Html) return value.value;
  if (Array.isArray(value)) return value.map(render).join('');
  return String(value ?? '').replace(/[&<>"']/g, (char) => entities[char]);
};

/** Builds email markup. Every inserted value is escaped unless it was built with html itself. */
export function html(strings: TemplateStringsArray, ...values: unknown[]) {
  return new Html(strings.reduce((out, part, i) => out + render(values[i - 1]) + part));
}

/** Text with its line breaks kept. */
export const paragraphs = (text: string) =>
  text.split(/\r?\n/).map((line, i) => (i ? html`<br>${line}` : html`${line}`));

/** Request value as trimmed text; anything that is not a string becomes empty. */
export const text = (value: unknown, max = 5000) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

/** Same, on a single line, for subjects and short fields. */
export const line = (value: unknown, max = 200) => text(value).replace(/\s+/g, ' ').slice(0, max);

export const lines = (value: unknown) => (Array.isArray(value) ? value.slice(0, 50).map((item) => line(item)).filter(Boolean) : []);

export const isEmail = (value: string) => /^[^\s@<>"?&,;:%]+@[^\s@<>"?&,;:%]+\.[^\s@<>"?&,;:%]+$/.test(value);
