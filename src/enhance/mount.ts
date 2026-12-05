/// <reference lib="dom" />

export async function mount(_root: HTMLElement): Promise<void> {
  // A theme renders into this root and uses the document .sky layer
  // (public/sky). It does not get its own sky.
  throw new Error('EnhanceUnavailable')
}
