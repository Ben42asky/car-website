import { getFeaturedCarsForHome } from "@/lib/data/cars"
import { HomePage } from "@/components/home-page"

export const dynamic = "force-dynamic"

export default async function Page() {
  const featuredCars = await getFeaturedCarsForHome(6)
  return <HomePage featuredCars={featuredCars} />
}
