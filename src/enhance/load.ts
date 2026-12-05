/// <reference lib="dom" />

export async function boot(): Promise<void> {
  if (document.documentElement.dataset.view !== 'enhanced') return
  const root = document.getElementById('enhance-root')
  if (!root) {
    reveal()
    return
  }
  try {
    const { mount } = await import('./mount.ts')
    await mount(root)
  } catch {
    reveal()
  }
}

function reveal(): void {
  document.documentElement.dataset.view = 'static'
}
