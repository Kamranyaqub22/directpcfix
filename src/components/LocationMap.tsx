/** Embedded Google Map centred on an area's coordinates — no API key required. */
export function LocationMap({
  lat,
  lng,
  name,
}: {
  lat?: number | null
  lng?: number | null
  name: string
}) {
  if (lat == null || lng == null) return null
  return (
    <div className="mt-12">
      <h2 className="text-xl font-semibold text-brand-900">Where we cover in {name}</h2>
      <div className="mt-5 overflow-hidden rounded-2xl border border-ink-100">
        <iframe
          title={`Map of ${name}`}
          src={`https://www.google.com/maps?q=${lat},${lng}&z=13&output=embed`}
          className="h-72 w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  )
}
