/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Optional JSON form endpoint (e.g. https://formspree.io/f/xxxx). Public by design. */
  readonly VITE_CONTACT_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
