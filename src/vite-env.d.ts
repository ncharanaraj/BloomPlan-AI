/// <reference types="vite/client" />

interface ImportMetaEnv {
  /**
   * Optional. When set, plan generation calls the real Gemini API instead
   * of the local mock generator. Get a free key at https://aistudio.google.com/apikey
   *
   * SECURITY NOTE: this is a client-side (VITE_-prefixed) variable, so it is
   * bundled into the JS shipped to the browser and visible to anyone who
   * opens devtools/network tab. That's an acceptable tradeoff for a demo or
   * hackathon build, but before shipping this to real users, move the
   * Gemini call behind a small backend/serverless proxy that holds the key
   * server-side instead.
   */
  readonly VITE_GEMINI_API_KEY?: string
  /** Optional. Defaults to "gemini-2.5-flash" if unset. */
  readonly VITE_GEMINI_MODEL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
