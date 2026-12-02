import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DeleteAllSheet } from './DeleteAllSheet';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let host: HTMLElement;
let root: Root;

beforeEach(() => {
  host = document.createElement('div');
  document.body.appendChild(host);
  root = createRoot(host);
});
afterEach(() => {
  act(() => root.unmount());
  host.remove();
});

function mount(over: Partial<React.ComponentProps<typeof DeleteAllSheet>> = {}) {
  const props = { open: true, onClose: vi.fn(), total: 5, pinned: 2, onConfirm: vi.fn(), ...over };
  act(() => root.render(<DeleteAllSheet {...props} />));
  return props;
}

const input = () => document.querySelector<HTMLInputElement>('input[type="text"]')!;
const checkbox = () => document.querySelector<HTMLInputElement>('input[type="checkbox"]');
const confirmBtn = () => document.querySelector<HTMLButtonElement>('button[type="submit"]')!;
const buttonByText = (t: string) => Array.from(document.querySelectorAll('button')).find((b) => b.textContent === t)!;

function type(value: string) {
  const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!;
  act(() => {
    set.call(input(), value);
    input().dispatchEvent(new Event('input', { bubbles: true }));
  });
}
const click = (el: Element) => act(() => el.dispatchEvent(new MouseEvent('click', { bubbles: true })));
const submit = () => act(() => confirmBtn().form!.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })));

describe('DeleteAllSheet', () => {
  it('keeps the confirm button disabled until DELETE is typed exactly', () => {
    const p = mount();
    expect(confirmBtn().disabled).toBe(true);
    for (const wrong of ['d', 'delete', 'DELET', 'DELETE!', 'yes']) {
      type(wrong);
      expect(confirmBtn().disabled).toBe(true);
      submit();
    }
    expect(p.onConfirm).not.toHaveBeenCalled();
    type('DELETE');
    expect(confirmBtn().disabled).toBe(false);
  });

  it('keeps pinned items by default and states the count', () => {
    const p = mount();
    expect(checkbox()!.checked).toBe(false);
    expect(confirmBtn().textContent).toBe('Delete 3 items');
    type('DELETE');
    submit();
    expect(p.onConfirm).toHaveBeenCalledWith(true);
  });

  it('deletes pinned items only when the box is ticked', () => {
    const p = mount();
    click(checkbox()!);
    expect(confirmBtn().textContent).toBe('Delete 5 items');
    type('DELETE');
    submit();
    expect(p.onConfirm).toHaveBeenCalledWith(false);
  });

  it('refuses when only pinned items exist and the box is unticked', () => {
    const p = mount({ total: 2, pinned: 2 });
    type('DELETE');
    expect(confirmBtn().disabled).toBe(true);
    submit();
    expect(p.onConfirm).not.toHaveBeenCalled();
  });

  it('hides the pinned checkbox when nothing is pinned', () => {
    mount({ pinned: 0 });
    expect(checkbox()).toBeNull();
  });

  it('Cancel closes without deleting', () => {
    const p = mount();
    type('DELETE');
    click(buttonByText('Cancel'));
    expect(p.onClose).toHaveBeenCalled();
    expect(p.onConfirm).not.toHaveBeenCalled();
  });

  it('forgets what was typed once closed', async () => {
    mount();
    type('DELETE');
    mount({ open: false });
    await act(async () => { await new Promise((r) => setTimeout(r, 250)); });
    mount({ open: true });
    expect(input().value).toBe('');
    expect(confirmBtn().disabled).toBe(true);
  });
});
