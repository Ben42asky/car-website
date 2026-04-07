import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

const IMG = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xkhZLxMPXqVNNAE5PoVcTwXpS9yKJR.png"

async function main() {
  await prisma.carImage.deleteMany()
  await prisma.car.deleteMany()

  const posted = new Date()
  posted.setDate(posted.getDate() - 3)

  const toyotaCorolla = await prisma.car.create({
    data: {
      name: "Toyota Corolla",
      make: "Toyota",
      model: "Corolla",
      year: 2018,
      priceKsh: 850_000,
      mileageKm: 45_000,
      fuel: "Petrol",
      transmission: "Automatic",
      condition: "Excellent",
      location: "Migori",
      description:
        "This well-maintained Toyota Corolla is in excellent condition with a full service history. Perfect for daily commuting with great fuel economy and reliability. The car has been garage-kept and shows minimal wear.",
      featured: true,
      verified: true,
      negotiable: true,
      views: 127,
      postedAt: posted,
      specifications: {
        engine: "1.8L 4-Cylinder",
        power: "140 HP",
        torque: "173 Nm",
        fuelTank: "50L",
        seatingCapacity: "5",
        doors: "4",
        drivetrain: "Front-Wheel Drive",
        color: "Silver Metallic",
        interiorColor: "Black Fabric",
      },
      features: [
        "Air Conditioning",
        "Power Steering",
        "Electric Windows",
        "Central Locking",
        "ABS Brakes",
        "Airbags (Driver & Passenger)",
        "Radio/CD Player",
        "USB Port",
        "Bluetooth Connectivity",
        "Reverse Camera",
        "Alloy Wheels",
        "Fog Lights",
      ],
      serviceHistory: [
        { date: "2024-01-15", service: "Full Service", mileage: 44_500 },
        { date: "2023-07-20", service: "Oil Change", mileage: 42_000 },
        { date: "2023-01-10", service: "Full Service", mileage: 39_500 },
      ],
      images: {
        create: [
          { url: IMG, sortOrder: 0 },
          { url: IMG, sortOrder: 1 },
          { url: IMG, sortOrder: 2 },
          { url: IMG, sortOrder: 3 },
          { url: IMG, sortOrder: 4 },
        ],
      },
    },
  })

  const others: Array<{
    name: string
    make: string
    model: string | null
    year: number
    priceKsh: number
    mileageKm: number
    fuel: string
    transmission: string
    condition: string
    featured: boolean
  }> = [
    {
      name: "Nissan Note",
      make: "Nissan",
      model: "Note",
      year: 2017,
      priceKsh: 720_000,
      mileageKm: 52_000,
      fuel: "Petrol",
      transmission: "CVT",
      condition: "Good",
      featured: true,
    },
    {
      name: "Honda Fit",
      make: "Honda",
      model: "Fit",
      year: 2019,
      priceKsh: 950_000,
      mileageKm: 38_000,
      fuel: "Hybrid",
      transmission: "CVT",
      condition: "Excellent",
      featured: false,
    },
    {
      name: "Mazda Demio",
      make: "Mazda",
      model: "Demio",
      year: 2016,
      priceKsh: 650_000,
      mileageKm: 68_000,
      fuel: "Petrol",
      transmission: "Manual",
      condition: "Good",
      featured: false,
    },
    {
      name: "Toyota Vitz",
      make: "Toyota",
      model: "Vitz",
      year: 2015,
      priceKsh: 580_000,
      mileageKm: 75_000,
      fuel: "Petrol",
      transmission: "CVT",
      condition: "Fair",
      featured: false,
    },
    {
      name: "Subaru Impreza",
      make: "Subaru",
      model: "Impreza",
      year: 2020,
      priceKsh: 1_200_000,
      mileageKm: 25_000,
      fuel: "Petrol",
      transmission: "CVT",
      condition: "Excellent",
      featured: true,
    },
  ]

  const defaultSpecs = {
    engine: "See listing",
    color: "As pictured",
  }

  for (const o of others) {
    await prisma.car.create({
      data: {
        name: o.name,
        make: o.make,
        model: o.model,
        year: o.year,
        priceKsh: o.priceKsh,
        mileageKm: o.mileageKm,
        fuel: o.fuel,
        transmission: o.transmission,
        condition: o.condition,
        location: "Migori",
        description: `Clean ${o.name} available at Suna Motors. Inspect and drive in Migori.`,
        featured: o.featured,
        verified: false,
        negotiable: true,
        views: 20,
        postedAt: new Date(),
        specifications: defaultSpecs,
        features: ["Inspection welcome", "Viewing in Migori"],
        serviceHistory: [],
        images: {
          create: [{ url: IMG, sortOrder: 0 }],
        },
      },
    })
  }

  console.log("Seeded cars:", 1 + others.length, "primary id Toyota Corolla:", toyotaCorolla.id)
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e)
    prisma.$disconnect()
    process.exit(1)
  })
