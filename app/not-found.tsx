import { LOCATION_CITY, SITE_NAME } from "@/lib/site"

const DEBUG_ENDPOINT = "http://127.0.0.1:7940/ingest/a0cb7906-5514-4727-8a7c-63649afe0ad2"
const DEBUG_SESSION_ID = "b2c434"

export default function NotFound() {
  // #region debug log - not-found render
  let debug: unknown = null
  try {
    const fs = require("fs") as typeof import("fs")
    debug = {
      nextChunksDirExists: fs.existsSync(require("path").join(process.cwd(), ".next", "server", "chunks")),
    }
  } catch {
    debug = { nextChunksDirExists: null }
  }

  void fetch(DEBUG_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", "X-Debug-Session-Id": DEBUG_SESSION_ID }, body: JSON.stringify({ sessionId: DEBUG_SESSION_ID, runId: "debug_pre", hypothesisId: "B", location: "app/not-found.tsx:6", message: "not-found page rendered", data: debug, timestamp: Date.now() }) }).catch(() => {})
  // #endregion

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="max-w-xl text-center space-y-3">
        <h1 className="font-heading font-bold text-4xl">Page not found</h1>
        <p className="text-muted-foreground">
          {SITE_NAME} serves cars and property in {LOCATION_CITY}. The link you tried may be incorrect.
        </p>
      </div>
    </div>
  )
}

