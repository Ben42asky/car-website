import { notFound } from "next/navigation"
import { getCarById, getRelatedCars } from "@/lib/data/cars"
import { CarDetailClient } from "./car-detail-client"

export const dynamic = "force-dynamic"

export default async function CarDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const numericId = Number.parseInt(id, 10)
  if (Number.isNaN(numericId)) notFound()

  // #region debug log - car detail page
  void fetch("http://127.0.0.1:7940/ingest/a0cb7906-5514-4727-8a7c-63649afe0ad2", { method: "POST", headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "b2c434" }, body: JSON.stringify({ sessionId: "b2c434", runId: "debug_pre", hypothesisId: "D", location: "app/cars/[id]/page.tsx:8", message: "CarDetailPage server loaded", data: { numericId }, timestamp: Date.now() }) }).catch(() => {})
  // #endregion

  const car = await getCarById(numericId)
  if (!car) notFound()

  const relatedCars = await getRelatedCars(numericId, 3)
  return <CarDetailClient car={car} relatedCars={relatedCars} />
}
