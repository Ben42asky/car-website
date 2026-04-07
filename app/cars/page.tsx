import { listCarsForListing } from "@/lib/data/cars"
import { CarsPageClient } from "./cars-page-client"

export const dynamic = "force-dynamic"

export default async function CarsPage() {
  // #region debug log - cars list page
  void fetch("http://127.0.0.1:7940/ingest/a0cb7906-5514-4727-8a7c-63649afe0ad2", { method: "POST", headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "b2c434" }, body: JSON.stringify({ sessionId: "b2c434", runId: "debug_pre", hypothesisId: "C", location: "app/cars/page.tsx:6", message: "CarsPage server loaded", data: {}, timestamp: Date.now() }) }).catch(() => {})
  // #endregion

  const cars = await listCarsForListing()
  return <CarsPageClient cars={cars} />
}
