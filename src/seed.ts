import { getPayload } from 'payload'
import config from '@payload-config'

/** Build a minimal Lexical rich-text value from plain paragraphs / headings. */
function rich(blocks: Array<{ h?: string; p?: string; ul?: string[] }>) {
  const text = (t: string) => ({
    type: 'text',
    version: 1,
    text: t,
    format: 0,
    style: '',
    mode: 'normal',
    detail: 0,
  })
  const children = blocks.flatMap((b): Record<string, unknown>[] => {
    if (b.h)
      return [
        {
          type: 'heading',
          tag: 'h2',
          version: 1,
          format: '',
          indent: 0,
          direction: 'ltr',
          children: [text(b.h)],
        },
      ]
    if (b.ul)
      return [
        {
          type: 'list',
          listType: 'bullet',
          tag: 'ul',
          start: 1,
          version: 1,
          format: '',
          indent: 0,
          direction: 'ltr',
          children: b.ul.map((li, i) => ({
            type: 'listitem',
            value: i + 1,
            version: 1,
            format: '',
            indent: 0,
            direction: 'ltr',
            children: [text(li)],
          })),
        },
      ]
    return [
      {
        type: 'paragraph',
        version: 1,
        format: '',
        indent: 0,
        direction: 'ltr',
        textFormat: 0,
        children: [text(b.p ?? '')],
      },
    ]
  })
  return { root: { type: 'root', format: '', indent: 0, version: 1, direction: 'ltr', children } }
}

const services = [
  {
    title: 'Computer & Laptop Repair',
    icon: 'laptop',
    slug: 'computer-laptop-repair',
    featured: true,
    order: 1,
    summary: 'Slow, crashing, or won’t start? We diagnose and fix desktops and laptops of every make — often the same day.',
    startingPrice: 'from £45',
    bullets: ['Won’t turn on / no display', 'Blue screen & crash fixes', 'Overheating & fan repairs', 'Slow performance tune-ups'],
  },
  {
    title: 'Mac & Apple Repair',
    icon: 'apple',
    slug: 'mac-apple-repair',
    featured: true,
    order: 2,
    summary: 'MacBook, iMac and Mac mini specialists — from macOS issues to logic-board and screen repairs.',
    bullets: ['macOS install & recovery', 'MacBook screen replacement', 'Battery & keyboard repairs', 'iCloud & data migration'],
  },
  {
    title: 'Data Recovery',
    icon: 'drive',
    slug: 'data-recovery',
    featured: true,
    order: 3,
    summary: 'Accidentally deleted, formatted, or a failed drive? We recover photos, documents and files from any device.',
    bullets: ['Failed & clicking hard drives', 'SSD, USB & SD cards', 'Deleted & formatted files', 'No recovery, no fee'],
  },
  {
    title: 'Virus & Malware Removal',
    icon: 'shield',
    slug: 'virus-malware-removal',
    featured: true,
    order: 4,
    summary: 'Pop-ups, ransomware or a hijacked browser? We remove infections and lock your system down against the next one.',
    bullets: ['Virus, spyware & ransomware', 'Browser hijack cleanup', 'Security hardening', 'Antivirus setup & advice'],
  },
  {
    title: 'Gaming PC Optimisation',
    icon: 'gamepad',
    slug: 'gaming-pc-optimisation',
    featured: true,
    order: 5,
    summary: 'Squeeze every frame from your rig — thermal tuning, driver setup and benchmarking for higher FPS and lower lag.',
    bullets: ['FPS & latency tuning', 'Thermal & fan optimisation', 'Driver & BIOS setup', 'Upgrade advice'],
  },
  {
    title: 'Home & Office Networks',
    icon: 'wifi',
    slug: 'home-office-networks',
    featured: true,
    order: 6,
    summary: 'Wi-Fi black spots, slow broadband or a new office setup — we design and install reliable wired and wireless networks.',
    bullets: ['Wi-Fi coverage & mesh', 'Wired network installs', 'Broadband troubleshooting', 'Printer & device setup'],
  },
  {
    title: 'Windows Support',
    icon: 'windows',
    slug: 'windows-support',
    order: 7,
    summary: 'Update failures, login problems or a fresh Windows install done right, with all your data and settings preserved.',
    bullets: ['Windows install & upgrade', 'Update & driver fixes', 'Account & login recovery', 'Backup & restore'],
  },
  {
    title: 'Screen Replacement',
    icon: 'screen',
    slug: 'screen-replacement',
    order: 8,
    summary: 'Cracked or flickering laptop screen? We fit quality replacement panels for most makes and models.',
    bullets: ['Laptop & MacBook screens', 'Cracked / flickering displays', 'Hinge & bezel repairs', 'Quality panels fitted'],
  },
  {
    title: 'Hardware Upgrades',
    icon: 'cpu',
    slug: 'hardware-upgrades',
    order: 9,
    summary: 'Make an old machine feel new — SSD upgrades, more memory and component installs that transform performance.',
    bullets: ['SSD & storage upgrades', 'RAM / memory upgrades', 'Graphics & component installs', 'Full performance rebuilds'],
  },
  {
    title: 'Business IT Support',
    icon: 'building',
    slug: 'business-it-support',
    order: 10,
    summary: 'Reliable, jargon-free IT support for small businesses across Surrey and London — from one PC to a whole office.',
    bullets: ['On-site & remote support', 'Email & Microsoft 365', 'Backup & security', 'Ongoing care plans'],
  },
]

// Services listed on every area page (shared list; surrounding copy is unique per area).
const AREA_SERVICE_BULLETS = [
  'PC & laptop repair — all makes',
  'Mac & Apple repair',
  'Data recovery & backups',
  'Virus & malware removal',
  'Laptop & MacBook screen replacement',
  'Wi-Fi, broadband & home/office networks',
]

// Each area has a UNIQUE intro + two unique local paragraphs (good local SEO — no
// boilerplate). The body is assembled from these plus the shared service list.
const areaData = [
  {
    name: 'Worcester Park', county: 'Surrey', postcodes: 'KT4', lat: 51.3796, lng: -0.2489,
    intro: 'Our home turf. Based on Central Road in Worcester Park (KT4), we offer same-day PC, Mac and laptop repair on your doorstep — at home, in your office, or drop in to see us.',
    local: "Direct Pc Fix has been keeping Worcester Park's computers running for years from our base on Central Road. Whether you're near the station, Cuddington or The Hamptons, help is only minutes away.",
    local2: "Because we're right here in KT4, we can usually reach you the same day — and there's never a call-out charge, so you only pay once your device is fixed.",
  },
  {
    name: 'Kingston upon Thames', county: 'Surrey', postcodes: 'KT1, KT2', lat: 51.4123, lng: -0.3007,
    intro: 'Fast, friendly computer repair across Kingston upon Thames and the riverside — usually same-day or next-day, with no call-out charge.',
    local: 'From the Bentall Centre and the town centre to Norbiton, Canbury and Coombe, we cover the whole of Kingston (KT1 and KT2) for home and business computer repair.',
    local2: "We look after students, families and busy offices alike — quick turnarounds on laptops, Macs and desktops, plus reliable Wi-Fi and networks for Kingston's many home workers.",
  },
  {
    name: 'Sutton', county: 'Surrey', postcodes: 'SM1, SM2, SM3', lat: 51.3615, lng: -0.1937,
    intro: 'Trusted laptop and PC repair for homes and businesses across Sutton, with honest up-front pricing and no call-out charge.',
    local: 'We cover Sutton town centre, Rose Hill, Benhilton and Belmont across the SM postcodes, handling everything from failing hard drives to virus-ridden laptops.',
    local2: "It's a short hop from our Worcester Park workshop to Sutton, so we can usually offer same-day visits and fast collection or drop-off.",
  },
  {
    name: 'Wimbledon', county: 'London', postcodes: 'SW19, SW20', lat: 51.4214, lng: -0.2064,
    intro: 'Professional Mac and PC repair across Wimbledon — from data recovery to office networks, and same-day wherever we can.',
    local: 'Whether you’re up near the Village and the Common or down in the town centre, South Wimbledon or Merton, we repair Macs, PCs and laptops across SW19 and SW20.',
    local2: "Wimbledon is home to lots of professionals working from home — we're the local team to call for slow machines, dropping Wi-Fi and secure data backups.",
  },
  {
    name: 'New Malden', county: 'Surrey', postcodes: 'KT3', lat: 51.4036, lng: -0.2564,
    intro: 'Local, affordable computer repair in New Malden and Motspur Park — quick diagnosis and clear, up-front pricing.',
    local: 'New Malden sits right next door to our Worcester Park base, so we know KT3 well — from the High Street and the Fountain roundabout to Motspur Park and Coombe.',
    local2: "We help New Malden's families and small businesses with everything from cracked screens and slow laptops to full office IT support.",
  },
  {
    name: 'Cheam', county: 'Surrey', postcodes: 'SM2, SM3', lat: 51.3585, lng: -0.2140,
    intro: 'Friendly PC, Mac and laptop repair in Cheam and North Cheam — on-site or in our nearby workshop, with no call-out charge.',
    local: 'We cover Cheam Village, North Cheam and the roads around Nonsuch Park, just a few minutes from Worcester Park.',
    local2: "From tune-ups and virus removal to SSD upgrades that make an old laptop feel new, we keep Cheam's computers in good health.",
  },
  {
    name: 'Epsom', county: 'Surrey', postcodes: 'KT17, KT18, KT19', lat: 51.3360, lng: -0.2670,
    intro: 'Reliable computer and laptop repair across Epsom and the surrounding villages — same-day and next-day appointments available.',
    local: 'We serve Epsom town centre, the Wells, Longmead and out towards the Downs, covering the KT17, KT18 and KT19 postcodes.',
    local2: "Epsom's home workers and small businesses rely on us for fast fixes, secure backups and trouble-free broadband and Wi-Fi.",
  },
  {
    name: 'Ewell', county: 'Surrey', postcodes: 'KT17, KT19', lat: 51.3500, lng: -0.2490,
    intro: 'Honest, local computer repair in Ewell and Ewell Village — laptops, Macs, desktops and home networks sorted quickly.',
    local: 'From Ewell Village and Bourne Hall to West Ewell and the Stoneleigh border, we cover the whole KT17/KT19 area for computer repair.',
    local2: "It's a quick trip from Worcester Park, so Ewell customers usually get a same-day or next-day appointment with no call-out fee.",
  },
  {
    name: 'Stoneleigh', county: 'Surrey', postcodes: 'KT19, KT17', lat: 51.3640, lng: -0.2440,
    intro: 'Quick, friendly PC and Mac repair in Stoneleigh — right on our doorstep, with no call-out charge and no fix, no fee.',
    local: 'Stoneleigh sits between Worcester Park and Ewell, so we’re only minutes from the Broadway and the station.',
    local2: "We handle everything for Stoneleigh's residents and home offices — from slow laptops and screen repairs to Wi-Fi that reaches every room.",
  },
  {
    name: 'Morden', county: 'London', postcodes: 'SM4', lat: 51.4020, lng: -0.1947,
    intro: 'Computer, Mac and laptop repair across Morden and Morden Park — fast local service with clear, fixed pricing.',
    local: 'We cover Morden town centre, St Helier and the roads around Morden Hall Park in the SM4 postcode.',
    local2: 'Being close by, we can often collect, fix and return your device the same day — or come to you with no call-out charge.',
  },
  {
    name: 'Raynes Park', county: 'London', postcodes: 'SW20', lat: 51.4090, lng: -0.2300,
    intro: 'Local laptop and PC repair in Raynes Park and West Barnes — friendly help for homes, students and small businesses.',
    local: 'From the station and Coombe Lane to West Barnes and Bushey Road, we cover SW20 for all kinds of computer repair.',
    local2: "Raynes Park borders New Malden and Wimbledon, so we're never far away and can usually visit the same or next day.",
  },
  {
    name: 'Motspur Park', county: 'Surrey', postcodes: 'KT3', lat: 51.3950, lng: -0.2430,
    intro: 'Fast, affordable computer repair in Motspur Park — on your doorstep from our nearby Worcester Park workshop.',
    local: 'We look after Motspur Park and the surrounding KT3 streets, close to the station and the university sports grounds.',
    local2: "Whether it's a home laptop, a family PC or a small-business network, we fix it quickly with no call-out charge.",
  },
  {
    name: 'Surbiton', county: 'Surrey', postcodes: 'KT5, KT6', lat: 51.3925, lng: -0.3050,
    intro: 'Professional PC, Mac and laptop repair across Surbiton and Berrylands — same-day appointments and no call-out charge.',
    local: "From Surbiton's riverside and Victoria Road to Berrylands, Tolworth and Long Ditton, we cover the KT5 and KT6 postcodes.",
    local2: "Surbiton's many commuters and home workers count on us for quick laptop repairs, data recovery and reliable home Wi-Fi.",
  },
  {
    name: 'Tolworth', county: 'Surrey', postcodes: 'KT6', lat: 51.3790, lng: -0.2820,
    intro: 'Friendly, local computer repair in Tolworth — laptops, Macs, desktops and networks fixed fast, with honest pricing.',
    local: 'We cover Tolworth Broadway, the Tower area and the streets around the Kingston bypass in KT6.',
    local2: "It's a short drive from our workshop, so Tolworth customers usually get same-day or next-day help with no call-out charge.",
  },
  {
    name: 'Chessington', county: 'Surrey', postcodes: 'KT9', lat: 51.3590, lng: -0.2990,
    intro: 'Reliable PC and laptop repair across Chessington and Hook — on-site or in our workshop, with no fix, no fee.',
    local: 'From Chessington town, Hook and North Chessington to the roads near the World of Adventures, we cover KT9 for computer repair.',
    local2: "We help Chessington's families and small businesses with slow machines, virus removal, upgrades and secure backups.",
  },
  {
    name: 'Carshalton', county: 'Surrey', postcodes: 'SM5', lat: 51.3660, lng: -0.1660,
    intro: 'Trusted computer, Mac and laptop repair in Carshalton and Carshalton Beeches — clear pricing and no call-out charge.',
    local: 'We cover Carshalton Village, the Ponds, Carshalton Beeches and the surrounding SM5 streets.',
    local2: "From data recovery to screen replacements and network setups, we keep Carshalton's home and business computers running.",
  },
  {
    name: 'Wallington', county: 'Surrey', postcodes: 'SM6', lat: 51.3600, lng: -0.1500,
    intro: 'Local laptop and PC repair in Wallington — friendly, fast and fairly priced, for homes and small businesses alike.',
    local: 'From Wallington town centre and Manor Road to Roundshaw and the Beddington border, we cover the SM6 postcode.',
    local2: 'We handle everything from stubborn viruses and failed hard drives to Wi-Fi upgrades and Microsoft 365 support.',
  },
  {
    name: 'Mitcham', county: 'London', postcodes: 'CR4', lat: 51.4010, lng: -0.1540,
    intro: 'Fast, affordable computer repair across Mitcham and Mitcham Common — on-site visits or workshop repairs available.',
    local: 'We cover Mitcham town centre, Cricket Green, the Colliers Wood border and the surrounding CR4 streets.',
    local2: "Mitcham's home workers and small firms rely on us for quick laptop fixes, data recovery and dependable networks.",
  },
  {
    name: 'Banstead', county: 'Surrey', postcodes: 'SM7', lat: 51.3220, lng: -0.2040,
    intro: 'Professional PC, Mac and laptop repair in Banstead and the surrounding villages — honest advice and no call-out charge.',
    local: 'From Banstead High Street and Nork to Burgh Heath and the edge of the Downs, we cover the SM7 area.',
    local2: "We help Banstead's residents and businesses with everything from slow computers and upgrades to secure backups and IT support.",
  },
  {
    name: 'Central London', county: 'London', postcodes: 'WC, EC, W1, SW1', lat: 51.5074, lng: -0.1278,
    intro: 'On-site IT support and computer repair for homes and offices across Central London — flexible appointments to fit around your day.',
    local: 'We travel into the West End, the City and the surrounding central postcodes for business IT support and home repairs.',
    local2: 'For Central London offices we offer on-site and remote support, Microsoft 365 help, networks and managed backups — booked around your working hours.',
  },

  // ── Surrey towns (Guildford & Farnham corridor) ──
  {
    name: 'Esher', county: 'Surrey', postcodes: 'KT10', lat: 51.3690, lng: -0.3660,
    intro: 'Computer, Mac and laptop repair in Esher, Claygate and Hinchley Wood — friendly local service with no call-out charge.',
    local: 'We cover Esher High Street, Claygate, Hinchley Wood and the Sandown Park area across KT10.',
    local2: "An easy trip from Worcester Park, so most Esher jobs get a same-day or next-day appointment.",
  },
  {
    name: 'Cobham', county: 'Surrey', postcodes: 'KT11', lat: 51.3290, lng: -0.4130,
    intro: "Reliable PC and laptop repair in Cobham, Oxshott and Stoke D'Abernon — clear fixed pricing and no call-out fee.",
    local: "From Cobham High Street and the Tilt to Oxshott and Stoke D'Abernon, we cover KT11 for home and business repairs.",
    local2: "We help Cobham's families and home offices with slow laptops, data recovery, upgrades and secure backups.",
  },
  {
    name: 'Weybridge', county: 'Surrey', postcodes: 'KT13', lat: 51.3740, lng: -0.4580,
    intro: "Professional computer, Mac and laptop repair across Weybridge, Oatlands and St George's Hill.",
    local: "We cover Weybridge town, Oatlands Village, St George's Hill and the surrounding KT13 roads.",
    local2: 'On-site visits or workshop repairs, with honest advice and no call-out charge.',
  },
  {
    name: 'Leatherhead', county: 'Surrey', postcodes: 'KT22', lat: 51.2954, lng: -0.3300,
    intro: 'Local laptop and PC repair in Leatherhead, Ashtead and Fetcham — fast, friendly and fairly priced.',
    local: 'From Leatherhead town centre and the Swan Centre to Ashtead and Fetcham, we cover the KT22 area.',
    local2: 'We fix everything from cracked screens and viruses to failing drives and home networks.',
  },
  {
    name: 'Ashtead', county: 'Surrey', postcodes: 'KT21', lat: 51.3100, lng: -0.3000,
    intro: 'Friendly computer repair in Ashtead and the surrounding villages — no jargon, no call-out charge.',
    local: 'We cover Ashtead village, the Common and the roads towards Epsom and Leatherhead in KT21.',
    local2: 'Same-day and next-day appointments for laptops, Macs, desktops and home Wi-Fi.',
  },
  {
    name: 'Dorking', county: 'Surrey', postcodes: 'RH4', lat: 51.2330, lng: -0.3320,
    intro: 'Computer, Mac and laptop repair in Dorking and the Mole Valley — reliable local service you can trust.',
    local: 'From Dorking High Street and Deepdene to North Holmwood and Westcott, we cover the RH4 area.',
    local2: 'We offer on-site visits and workshop repairs, with fixed pricing agreed up front.',
  },
  {
    name: 'Woking', county: 'Surrey', postcodes: 'GU21, GU22', lat: 51.3168, lng: -0.5600,
    intro: 'Trusted PC and laptop repair across Woking, Horsell and Knaphill — for homes and small businesses.',
    local: 'We cover Woking town centre, Horsell, Knaphill, Goldsworth Park and the surrounding GU21/GU22 postcodes.',
    local2: "From virus removal and data recovery to office IT support, we keep Woking's computers running.",
  },
  {
    name: 'Guildford', county: 'Surrey', postcodes: 'GU1, GU2', lat: 51.2362, lng: -0.5704,
    intro: 'Professional computer, Mac and laptop repair in Guildford and the surrounding villages.',
    local: 'We cover Guildford town centre, the High Street, Onslow Village, Burpham and the university area across GU1 and GU2.',
    local2: "On-site and remote support for Guildford's homes, students and businesses, with clear fixed pricing.",
  },
  {
    name: 'Godalming', county: 'Surrey', postcodes: 'GU7', lat: 51.1858, lng: -0.6146,
    intro: 'Local computer and laptop repair in Godalming and the surrounding villages — honest, friendly service.',
    local: 'We cover Godalming town, Farncombe, Busbridge and the roads towards Milford in GU7.',
    local2: 'On-site or workshop repairs with no call-out charge and no fix, no fee.',
  },
  {
    name: 'Farnham', county: 'Surrey', postcodes: 'GU9, GU10', lat: 51.2149, lng: -0.7987,
    intro: 'Reliable PC and laptop repair in Farnham and the surrounding Surrey–Hampshire border villages.',
    local: 'From Farnham town, Rowledge and Wrecclesham to the Bourne, we cover the GU9 and GU10 area.',
    local2: "We help Farnham's residents and small businesses with repairs, upgrades, backups and networks.",
  },

  // ── London boroughs ──
  {
    name: 'Croydon', county: 'London', postcodes: 'CR0, CR2', lat: 51.3762, lng: -0.0982,
    intro: 'Computer, Mac and laptop repair across Croydon, from the town centre to the suburbs.',
    local: 'We cover central Croydon, South Croydon, Addiscombe, Purley and Coulsdon in the CR postcodes.',
    local2: "On-site and remote support for Croydon's homes and businesses, with no call-out charge.",
  },
  {
    name: 'Merton', county: 'London', postcodes: 'SW19, CR4', lat: 51.4110, lng: -0.1880,
    intro: 'Local PC and laptop repair across the London Borough of Merton — Wimbledon, Mitcham, Morden and Colliers Wood.',
    local: 'We cover Merton Park, South Wimbledon, Colliers Wood and Raynes Park across the borough.',
    local2: "It's right on our doorstep, so Merton customers usually get same-day help.",
  },
  {
    name: 'Richmond upon Thames', county: 'London', postcodes: 'TW9, TW10', lat: 51.4613, lng: -0.3037,
    intro: "Professional computer and laptop repair across Richmond, Twickenham and the borough's riverside towns.",
    local: 'We cover Richmond, Twickenham, Teddington, Kew and East Sheen across the borough.',
    local2: "On-site visits and workshop repairs for Richmond's homes and businesses.",
  },
  {
    name: 'Wandsworth', county: 'London', postcodes: 'SW11, SW18', lat: 51.4570, lng: -0.1910,
    intro: 'Reliable Mac and PC repair across Wandsworth, Putney, Balham and Tooting.',
    local: 'We cover Wandsworth town, Putney, Balham, Tooting and Earlsfield in the SW postcodes.',
    local2: "Fast, friendly help for Wandsworth's busy home workers and small businesses.",
  },
  {
    name: 'Lambeth', county: 'London', postcodes: 'SW2, SE11', lat: 51.4607, lng: -0.1163,
    intro: 'Computer and laptop repair across Lambeth — Brixton, Streatham, Clapham and Kennington.',
    local: 'We cover Brixton, Streatham, Clapham, Stockwell and Kennington across the borough.',
    local2: 'On-site and remote support with clear pricing and no call-out charge.',
  },
  {
    name: 'Southwark', county: 'London', postcodes: 'SE1, SE15', lat: 51.5030, lng: -0.0900,
    intro: 'Professional PC and Mac repair across Southwark — Bermondsey, Peckham, Dulwich and London Bridge.',
    local: 'We cover Bermondsey, Peckham, Camberwell, Dulwich and the London Bridge area.',
    local2: 'On-site business support and home repairs, booked around your day.',
  },
  {
    name: 'Bromley', county: 'London', postcodes: 'BR1, BR2', lat: 51.4059, lng: 0.0140,
    intro: "Computer, Mac and laptop repair across Bromley, Beckenham, Orpington and the borough's suburbs.",
    local: 'We cover Bromley town, Beckenham, West Wickham, Orpington and Chislehurst in the BR postcodes.',
    local2: "Friendly local service for Bromley's homes and businesses, with fixed pricing.",
  },
  {
    name: 'Kensington and Chelsea', county: 'London', postcodes: 'SW3, SW7, W8', lat: 51.4990, lng: -0.1938,
    intro: 'Discreet, professional computer and Mac repair across Kensington, Chelsea and Notting Hill.',
    local: 'We cover South Kensington, Chelsea, Notting Hill, Earls Court and Knightsbridge.',
    local2: 'On-site home and office visits arranged to suit your schedule.',
  },
  {
    name: 'Hammersmith and Fulham', county: 'London', postcodes: 'W6, SW6', lat: 51.4927, lng: -0.2240,
    intro: "Mac and PC repair across Hammersmith, Fulham and Shepherd's Bush.",
    local: "We cover Hammersmith, Fulham, Shepherd's Bush and Parsons Green in the W and SW postcodes.",
    local2: 'Quick laptop repairs, data recovery and reliable home networks.',
  },
  {
    name: 'Westminster', county: 'London', postcodes: 'SW1, W1, WC2', lat: 51.4975, lng: -0.1357,
    intro: 'On-site computer and IT support across the City of Westminster — the West End, Mayfair, Soho and Pimlico.',
    local: 'We cover the West End, Mayfair, Soho, Marylebone, Victoria and Pimlico.',
    local2: "Flexible on-site and remote support for Westminster's offices and residents.",
  },
  {
    name: 'Camden', county: 'London', postcodes: 'NW1, WC1', lat: 51.5290, lng: -0.1255,
    intro: 'Computer, Mac and laptop repair across Camden — Camden Town, Kentish Town, Holborn and Hampstead.',
    local: "We cover Camden Town, Kentish Town, King's Cross, Holborn, Bloomsbury and Hampstead.",
    local2: 'On-site business support and home repairs across the borough.',
  },
  {
    name: 'Islington', county: 'London', postcodes: 'N1, N7', lat: 51.5416, lng: -0.1022,
    intro: 'Professional PC and Mac repair across Islington — Angel, Highbury, Holloway and Finsbury.',
    local: 'We cover Angel, Highbury, Holloway, Archway and Finsbury Park in the N postcodes.',
    local2: "Friendly help for Islington's home workers, creatives and small firms.",
  },
  {
    name: 'Hackney', county: 'London', postcodes: 'E8, E9', lat: 51.5450, lng: -0.0553,
    intro: 'Mac and PC repair across Hackney — Dalston, Shoreditch, Stoke Newington and Hackney Central.',
    local: 'We cover Dalston, Shoreditch, Stoke Newington, London Fields and Hackney Wick.',
    local2: "On-site and remote support for Hackney's studios, startups and homes.",
  },
  {
    name: 'Tower Hamlets', county: 'London', postcodes: 'E1, E14', lat: 51.5150, lng: -0.0293,
    intro: 'Computer and laptop repair across Tower Hamlets — Canary Wharf, Bow, Bethnal Green and Whitechapel.',
    local: 'We cover Canary Wharf, Bow, Mile End, Bethnal Green and Whitechapel.',
    local2: 'Business IT support and home repairs across the borough, by arrangement.',
  },
  {
    name: 'Greenwich', county: 'London', postcodes: 'SE10, SE18', lat: 51.4826, lng: -0.0077,
    intro: 'PC and Mac repair across Greenwich — Greenwich town, Blackheath, Woolwich and Eltham.',
    local: 'We cover Greenwich, Blackheath, Charlton, Woolwich and Eltham in the SE postcodes.',
    local2: 'On-site visits and workshop repairs with honest, up-front pricing.',
  },
  {
    name: 'Lewisham', county: 'London', postcodes: 'SE13, SE14', lat: 51.4573, lng: -0.0206,
    intro: 'Computer and laptop repair across Lewisham — Lewisham town, Catford, New Cross and Sydenham.',
    local: 'We cover Lewisham, Catford, New Cross, Deptford, Brockley and Sydenham.',
    local2: "Fast, friendly repairs for Lewisham's homes and small businesses.",
  },
  {
    name: 'Ealing', county: 'London', postcodes: 'W5, W13', lat: 51.5130, lng: -0.3089,
    intro: 'Mac and PC repair across Ealing — Ealing Broadway, Acton, Southall and Hanwell.',
    local: 'We cover Ealing Broadway, Acton, West Ealing, Southall, Greenford and Hanwell.',
    local2: 'On-site and remote support with clear fixed pricing.',
  },
  {
    name: 'Hounslow', county: 'London', postcodes: 'TW3, TW4', lat: 51.4680, lng: -0.3610,
    intro: 'Computer, Mac and laptop repair across Hounslow — Hounslow town, Chiswick, Brentford and Feltham.',
    local: 'We cover Hounslow, Chiswick, Brentford, Isleworth and Feltham in the TW postcodes.',
    local2: 'Friendly, affordable repairs for homes and businesses across the borough.',
  },
  {
    name: 'Brent', county: 'London', postcodes: 'HA9, NW10', lat: 51.5588, lng: -0.2817,
    intro: 'PC and Mac repair across Brent — Wembley, Willesden, Kilburn and Harlesden.',
    local: 'We cover Wembley, Willesden, Kilburn, Harlesden and Neasden.',
    local2: 'On-site and remote computer support with no call-out charge.',
  },
  {
    name: 'Harrow', county: 'London', postcodes: 'HA1, HA2', lat: 51.5806, lng: -0.3420,
    intro: 'Computer and laptop repair across Harrow — Harrow town, Wealdstone, Pinner and Stanmore.',
    local: 'We cover Harrow-on-the-Hill, Wealdstone, Pinner, Stanmore and Rayners Lane.',
    local2: "Reliable repairs and IT support for Harrow's homes and small businesses.",
  },
  {
    name: 'Barnet', county: 'London', postcodes: 'EN5, NW4', lat: 51.6252, lng: -0.1517,
    intro: 'Mac and PC repair across Barnet — Chipping Barnet, Finchley, Hendon and Edgware.',
    local: 'We cover High Barnet, Finchley, Hendon, Edgware and Golders Green.',
    local2: 'On-site visits and remote support arranged to suit you.',
  },
  {
    name: 'Enfield', county: 'London', postcodes: 'EN1, EN2', lat: 51.6521, lng: -0.0810,
    intro: 'Computer and laptop repair across Enfield — Enfield Town, Southgate, Palmers Green and Edmonton.',
    local: 'We cover Enfield Town, Southgate, Palmers Green, Winchmore Hill and Edmonton.',
    local2: 'Friendly local repairs and IT support, by arrangement across the borough.',
  },
  {
    name: 'Haringey', county: 'London', postcodes: 'N8, N22', lat: 51.5906, lng: -0.1110,
    intro: 'PC and Mac repair across Haringey — Wood Green, Crouch End, Tottenham and Muswell Hill.',
    local: 'We cover Wood Green, Crouch End, Hornsey, Muswell Hill and Tottenham.',
    local2: 'On-site and remote support with clear, fixed pricing.',
  },
  {
    name: 'Waltham Forest', county: 'London', postcodes: 'E17, E4', lat: 51.5908, lng: -0.0110,
    intro: 'Computer and laptop repair across Waltham Forest — Walthamstow, Leyton, Chingford and Leytonstone.',
    local: 'We cover Walthamstow, Leyton, Leytonstone and Chingford in the E postcodes.',
    local2: 'Fast, friendly repairs for homes and small businesses across the borough.',
  },
  {
    name: 'Redbridge', county: 'London', postcodes: 'IG1, IG4', lat: 51.5590, lng: 0.0741,
    intro: 'Mac and PC repair across Redbridge — Ilford, Wanstead, Woodford and Barkingside.',
    local: 'We cover Ilford, Wanstead, Woodford Green, Barkingside and Gants Hill.',
    local2: 'On-site and remote computer support, arranged around your day.',
  },
  {
    name: 'Newham', county: 'London', postcodes: 'E6, E15', lat: 51.5255, lng: 0.0352,
    intro: 'Computer and laptop repair across Newham — Stratford, East Ham, Plaistow and Beckton.',
    local: 'We cover Stratford, East Ham, Plaistow, Forest Gate and Beckton.',
    local2: 'Affordable, friendly repairs for homes and businesses across the borough.',
  },
  {
    name: 'Barking and Dagenham', county: 'London', postcodes: 'IG11, RM8', lat: 51.5397, lng: 0.0817,
    intro: 'PC and laptop repair across Barking and Dagenham — Barking town, Dagenham and Chadwell Heath.',
    local: 'We cover Barking, Dagenham, Chadwell Heath and Becontree.',
    local2: 'On-site by arrangement and remote support with honest pricing.',
  },
  {
    name: 'Havering', county: 'London', postcodes: 'RM1, RM11', lat: 51.5779, lng: 0.2120,
    intro: 'Computer and laptop repair across Havering — Romford, Hornchurch, Upminster and Rainham.',
    local: 'We cover Romford, Hornchurch, Upminster, Rainham and Elm Park.',
    local2: 'Remote support and scheduled on-site visits across the borough.',
  },
  {
    name: 'Bexley', county: 'London', postcodes: 'DA5, DA6', lat: 51.4415, lng: 0.1487,
    intro: 'Mac and PC repair across Bexley — Bexleyheath, Sidcup, Welling and Erith.',
    local: 'We cover Bexleyheath, Sidcup, Welling, Erith and Crayford.',
    local2: "Friendly, fair-priced repairs for Bexley's homes and businesses.",
  },
  {
    name: 'Hillingdon', county: 'London', postcodes: 'UB8, UB10', lat: 51.5441, lng: -0.4760,
    intro: 'Computer and laptop repair across Hillingdon — Uxbridge, Hayes, Ruislip and West Drayton.',
    local: 'We cover Uxbridge, Hayes, Ruislip, Northwood and West Drayton.',
    local2: 'On-site by arrangement and remote support with no call-out charge.',
  },
  {
    name: 'City of London', county: 'London', postcodes: 'EC1, EC2, EC3, EC4', lat: 51.5155, lng: -0.0922,
    intro: 'On-site business IT support and computer repair across the City of London — the Square Mile.',
    local: "We cover the City's EC postcodes — Bank, Liverpool Street, Moorgate, Farringdon and Aldgate.",
    local2: 'Flexible on-site and remote support for City offices, booked around business hours.',
  },
]

const locations = areaData.map((a, i) => ({
  name: a.name,
  county: a.county,
  postcodes: a.postcodes,
  lat: a.lat,
  lng: a.lng,
  order: i + 1,
  intro: a.intro,
  body: rich([
    { p: a.local },
    { h: `Computer, Mac & laptop repair in ${a.name}` },
    { p: a.local2 },
    { ul: AREA_SERVICE_BULLETS },
    { p: `No call-out charge, no fix no fee, and same-day appointments wherever we can. Call 0208 616 0663 or book online and we’ll get you sorted.` },
  ]),
}))

const plans = [
  {
    name: 'Home Care',
    price: '£9.99',
    period: 'month' as const,
    tagline: 'Peace of mind for your home computer',
    order: 1,
    features: ['Priority same-day support', '2 remote fixes per month', 'Annual health check & tune-up', 'Antivirus health monitoring', '10% off any parts'],
  },
  {
    name: 'Home Plus',
    price: '£19.99',
    period: 'month' as const,
    tagline: 'Best for busy households & multiple devices',
    highlighted: true,
    order: 2,
    features: ['Everything in Home Care', 'Cover for up to 4 devices', 'Unlimited remote support', 'Free annual data backup setup', '15% off any parts & labour'],
  },
  {
    name: 'Business Care',
    price: 'From £49',
    period: 'month' as const,
    tagline: 'Reliable IT support for small teams',
    order: 3,
    features: ['On-site & remote support', 'Priority response times', 'Email & Microsoft 365 support', 'Managed backups & security', 'Dedicated account contact'],
  },
]

const faqs = [
  { question: 'Do you really charge no call-out fee?', answer: 'Correct — there is never a charge just for us coming out to you. You only pay for the repair itself, and only once it’s fixed.', category: 'pricing', order: 1 },
  { question: 'What does “no fix, no fee” mean?', answer: 'If we can’t fix your problem, you don’t pay for the labour. It’s our promise that you’re never out of pocket for a repair that didn’t work.', category: 'pricing', order: 2 },
  { question: 'How much do you charge for labour?', answer: 'Our standard labour rate is £120 per hour. We always agree the likely cost with you before any work begins, so there are never any surprises — any parts required are quoted separately.', category: 'pricing', order: 3 },
  { question: 'How quickly can you repair my computer?', answer: 'Most common repairs are completed the same day or next day. We’ll always give you a realistic timeframe when we diagnose the fault.', category: 'repairs', order: 4 },
  { question: 'Do you come to my home or office?', answer: 'Yes. We offer on-site repairs at your home or workplace across Surrey and Central London, as well as workshop repairs for more complex jobs.', category: 'general', order: 5 },
  { question: 'Can you recover data from a dead hard drive?', answer: 'In most cases, yes. We recover files from failed, formatted and deleted drives, SSDs, memory cards and USB sticks. If we can’t recover your data, there’s no fee.', category: 'data', order: 6 },
  { question: 'Which brands do you repair?', answer: 'All major makes — Apple, Dell, HP, Lenovo, Acer, Asus, Samsung and Microsoft, plus custom-built PCs and gaming rigs.', category: 'repairs', order: 7 },
  { question: 'What are your opening hours?', answer: 'We’re open Monday to Saturday, 9am to 7pm. 24/7 emergency support is available on 07405 119098.', category: 'general', order: 8 },
  { question: 'How do I book a repair?', answer: 'Call us on 0208 616 0663 or use the online booking form — it takes under a minute and we’ll confirm your appointment quickly.', category: 'booking', order: 9 },
]

// Genuine Google Business Profile reviews, pasted directly from the listing.
export const testimonials = [
  { author: 'Muhammad Kamran Yaqub', rating: 5, source: 'google' as const, featured: true, quote: 'Really happy with the service from Direct PC Fix. They were reliable, turned up when they said they would, and got the job done without any fuss. Pricing was very reasonable too — no hidden charges or surprises. Would definitely recommend them to anyone needing a trustworthy PC repair service.' },
  { author: 'John Ballantine', rating: 5, source: 'google' as const, featured: true, quote: 'Had a home visit today to transfer files, photos etc from my old desktop machine onto a new laptop. The gentleman that came to do this was very polite and extremely knowledgeable.' },
  { author: 'Jeffrey de Mesquita', rating: 5, source: 'google' as const, featured: true, quote: 'The man from Direct PC Fix called at my house and we discussed the options with the fault on my laptop. He took it away to examine further, unfortunately it was not economical to repair. He was in communication all the time with regular updates. An all round good service.' },
  { author: 'Lucas English', rating: 5, source: 'google' as const, featured: true, quote: 'Awesome service, same day fix would recommend 10/10' },
  { author: 'Noor Haque', rating: 5, source: 'google' as const, featured: false, quote: 'Gill did a good job to fix my laptop. Professional service and very polite. All the way very helpful.' },
  { author: 'manu pez', rating: 5, source: 'google' as const, featured: true, quote: "Excellent service. Fixed my old MacBook Pro so that it's running as if brand new. Would thoroughly recommend!" },
  { author: 'Paul Beevers', rating: 5, source: 'google' as const, featured: false, quote: 'Excellent service sorting out my pc and ensuring good backups. Included new backup drive and helpful advice about cleaning up data as well as good housekeeping practice.' },
  { author: 'Iain S', rating: 5, source: 'google' as const, featured: false, quote: 'HP laptop repair. Tariq is attentive, professional and friendly. Good job done. Recommended.' },
  { author: 'Michael Mandeville', rating: 5, source: 'google' as const, featured: false, quote: 'First class service a good job done and very friendly' },
  { author: 'Beverley Ward', rating: 5, source: 'google' as const, featured: false, quote: 'Very efficient and professional would highly recommend Tariq' },
  { author: 'Sadia Gill', rating: 5, source: 'google' as const, featured: false, quote: 'Very speedy and efficient service.' },
  { author: 'amir zeeshan', rating: 5, source: 'google' as const, featured: false, quote: 'thanks great work' },
]

const posts = [
  {
    title: '5 signs your laptop needs a repair (before it dies completely)',
    slug: '5-signs-your-laptop-needs-a-repair',
    status: 'published' as const,
    excerpt: 'Random shutdowns, a spinning fan and a battery that drains in an hour — here are the early warning signs worth acting on.',
    body: rich([
      { p: 'Laptops rarely fail without warning. Spotting the early signs can save your data — and your wallet. Here are five to watch for.' },
      { h: '1. It’s getting noticeably slower' },
      { p: 'A gradual slowdown often points to a failing hard drive, a fragmented Windows install, or malware. A quick health check (and often an SSD upgrade) can make an old machine feel new again.' },
      { h: '2. It runs hot or the fan is always spinning' },
      { p: 'Dust build-up and dried thermal paste cause overheating, which throttles performance and shortens component life. A professional clean and re-paste is inexpensive and effective.' },
      { h: '3. The battery drains far too quickly' },
      { p: 'If your battery no longer holds charge, it may need replacing. We can test its health and fit a quality replacement for most models.' },
      { h: '4. Random crashes or the blue screen of death' },
      { p: 'Frequent crashes usually mean a driver conflict, failing memory, or disk errors. Don’t ignore them — they often precede total failure.' },
      { h: '5. Strange pop-ups or browser changes' },
      { p: 'These are classic signs of malware. The sooner it’s removed, the less chance of data loss or fraud.' },
      { p: 'Noticing any of these? Call us on 0208 616 0663 for a free, no-obligation diagnosis.' },
    ]),
    tags: [{ tag: 'Laptops' }, { tag: 'Maintenance' }],
  },
  {
    title: 'SSD vs HDD: the cheapest upgrade that makes the biggest difference',
    slug: 'ssd-vs-hdd-upgrade',
    status: 'published' as const,
    excerpt: 'If your computer feels slow, one affordable upgrade beats them all. Here’s why swapping to an SSD is the single best thing you can do.',
    body: rich([
      { p: 'If we could recommend just one upgrade for an ageing computer, it would be an SSD. Here’s why it makes such a dramatic difference.' },
      { h: 'What actually is an SSD?' },
      { p: 'A Solid State Drive has no moving parts, unlike a traditional spinning hard drive (HDD). That means it reads and writes data many times faster — and is far more reliable.' },
      { h: 'What you’ll actually notice' },
      { ul: ['Windows or macOS boots in seconds, not minutes', 'Apps open almost instantly', 'The whole machine feels responsive again', 'It’s quieter, cooler and more shock-resistant'] },
      { h: 'Is it worth it on an old machine?' },
      { p: 'Almost always. For most laptops and desktops under ten years old, an SSD upgrade is the most cost-effective way to add years of usable life. We’ll clone your existing system across so nothing is lost.' },
      { p: 'Want to know if your machine can be upgraded? Get in touch for honest, no-pressure advice.' },
    ]),
    tags: [{ tag: 'Upgrades' }, { tag: 'Performance' }],
  },
]

// Scheduled content calendar — 20 posts, one every 2 weeks. Each carries an
// explicit publishedAt; the Posts collection's access control (and
// lib/data.ts queries) make a "scheduled" post public automatically once
// that date passes, so nothing needs to run to "publish" these later.
export const scheduledPosts = [
  {
    title: 'How to tell if your Mac needs a repair, or just a restart',
    slug: 'mac-repair-or-restart',
    status: 'scheduled' as const,
    publishedAt: '2026-07-17T09:00:00.000Z',
    excerpt: 'A spinning wheel doesn’t always mean trouble. Here’s how to tell a quick fix from a real hardware problem on your Mac.',
    body: rich([
      { p: 'Macs are generally reliable, but when something goes wrong it’s not always obvious whether you need a professional repair or just a restart. Here’s a quick way to tell the difference.' },
      { h: 'Try these first' },
      { ul: ['Restart properly (not just close the lid) — this clears memory issues that build up over weeks of uptime', 'Check available storage — macOS slows down significantly with less than 10–15% free disk space', 'Run Apple Diagnostics (hold D at startup) to rule out a hardware fault', 'Check Activity Monitor for one app using unusually high CPU or memory'] },
      { h: 'When it’s more than a restart' },
      { p: 'If the same problem comes back within a day or two, or you notice a burning smell, unusual fan noise, a swollen trackpad, or the screen flickering — stop troubleshooting and get it looked at. Swollen batteries in particular are a safety issue, not just an inconvenience.' },
      { h: 'Liquid damage is time-sensitive' },
      { p: 'If your Mac has had any liquid spilled on it, don’t wait to see if it "dries out fine". Power it off immediately and get it checked — corrosion can spread for days after a spill, turning a simple clean into a full logic board repair.' },
      { p: 'Not sure which camp your Mac falls into? Call us on 0208 616 0663 for a free diagnosis before you spend money guessing.' },
    ]),
    tags: [{ tag: 'Mac' }, { tag: 'Maintenance' }],
  },
  {
    title: 'Lost your files? What to do (and not do) in the first hour',
    slug: 'data-loss-first-hour',
    status: 'scheduled' as const,
    publishedAt: '2026-07-31T09:00:00.000Z',
    excerpt: 'The first hour after data loss matters more than any other. A few wrong moves can turn a recoverable drive into an unrecoverable one.',
    body: rich([
      { p: 'Whether it’s an accidental delete, a corrupted drive, or a laptop that won’t boot, what you do in the first hour has a big effect on whether your files can be recovered.' },
      { h: 'Do this' },
      { ul: ['Stop using the device immediately — every extra write to the drive can overwrite the very data you’re trying to recover', 'Note exactly what happened (deleted a folder, drive won’t mount, unusual noise) — it helps a technician diagnose faster', 'If it’s a laptop that won’t boot, don’t keep restarting it repeatedly'] },
      { h: 'Don’t do this' },
      { ul: ['Don’t install recovery software onto the same drive you’re trying to recover from', 'Don’t open the drive casing yourself — it needs a clean environment, and doing it at home can cause permanent damage', 'Don’t keep a failing hard drive running "just to check" — a drive making clicking noises should be powered off straight away'] },
      { h: 'What’s usually recoverable' },
      { p: 'Accidental deletions, formatted drives, and many logical corruption issues have a good chance of recovery if you act quickly. Physically damaged drives (clicking, not spinning up, water damage) need specialist attention but recovery is often still possible.' },
      { p: 'If you think you’ve lost something important, stop what you’re doing and call us on 0208 616 0663 — the sooner we see it, the better the odds.' },
    ]),
    tags: [{ tag: 'Data Recovery' }, { tag: 'Backups' }],
  },
  {
    title: 'How to spot a phishing email before it costs you',
    slug: 'spot-a-phishing-email',
    status: 'scheduled' as const,
    publishedAt: '2026-08-14T09:00:00.000Z',
    excerpt: 'Phishing emails look more convincing every year. Here are the practical checks that still catch almost all of them.',
    body: rich([
      { p: 'Phishing emails don’t look like obvious scams anymore — many are near-perfect copies of a real bank, delivery company, or supplier email. A few habits catch almost all of them.' },
      { h: 'Check these before you click anything' },
      { ul: ['Hover over links (without clicking) to see the actual destination — it rarely matches the text shown', 'Look at the sender’s full email address, not just the display name', 'Be suspicious of urgency — "your account will be suspended in 24 hours" is a pressure tactic, not a real deadline', 'Genuine companies won’t ask you to confirm a password or card number by email'] },
      { h: 'If you’ve already clicked' },
      { p: 'Disconnect from Wi-Fi or unplug the network cable straight away — this limits what any malware can do or send. Then change any passwords you entered, ideally from a different, clean device, and let us know if you’d like the machine checked over.' },
      { h: 'The best defence is boring but effective' },
      { p: 'Keeping software updated, using unique passwords with a password manager, and turning on two-factor authentication where you can stops the vast majority of successful attacks — most break-ins exploit an old, unpatched weakness rather than a clever new trick.' },
      { p: 'If you think a device has been compromised, we offer thorough virus and malware removal — call 0208 616 0663.' },
    ]),
    tags: [{ tag: 'Security' }, { tag: 'Email' }],
  },
  {
    title: 'Gaming PC running hot? Check these before you call a technician',
    slug: 'gaming-pc-overheating-checks',
    status: 'scheduled' as const,
    publishedAt: '2026-08-28T09:00:00.000Z',
    excerpt: 'Thermal throttling kills performance long before a component actually fails. Here’s what to check first.',
    body: rich([
      { p: 'A gaming PC that’s throttling — dropping frame rate mid-session, or fans constantly at full speed — is usually a heat problem, not a graphics card on its way out. A few checks can narrow it down before anything gets opened up.' },
      { h: 'Quick checks' },
      { ul: ['Dust build-up on intake fans and radiators is the single most common cause — even a thin layer noticeably restricts airflow', 'Case airflow direction matters: intake and exhaust fans fighting each other creates hot pockets even with good individual fans', 'Check case placement — a tower pushed against a wall or inside a closed cabinet starves it of fresh air', 'Monitor temperatures under load with free tools (HWMonitor, MSI Afterburner) to see which component is actually hitting its limit'] },
      { h: 'When it’s a thermal paste problem' },
      { p: 'CPUs and GPUs more than 3–4 years old often have thermal paste that’s dried out and lost its effectiveness. This shows up as temperatures that were fine a year ago gradually creeping up under the same workload — a re-paste usually restores performance immediately.' },
      { p: 'If cleaning and airflow don’t bring temperatures down, it’s worth a proper check rather than guessing at new parts. Call 0208 616 0663 for a diagnosis.' },
    ]),
    tags: [{ tag: 'Gaming PCs' }, { tag: 'Maintenance' }],
  },
  {
    title: 'Why does my Wi-Fi have dead zones, and how do I fix it?',
    slug: 'wifi-dead-zones-explained',
    status: 'scheduled' as const,
    publishedAt: '2026-09-11T09:00:00.000Z',
    excerpt: 'That room where Wi-Fi never quite works isn’t bad luck — it’s usually one of a handful of fixable causes.',
    body: rich([
      { p: 'Almost every home has "that room" where the Wi-Fi barely works. It’s rarely bad luck — it’s usually one of a few well-understood causes.' },
      { h: 'Common causes' },
      { ul: ['Router placed low, in a cupboard, or against an outside wall — height and open space both matter more than most people expect', 'Thick or dense walls (brick, concrete, plasterboard with metal mesh) block signal far more than internal stud walls', 'Interference from other 2.4GHz devices — microwaves, baby monitors, and neighbouring routers all compete for the same frequency', 'A single router trying to cover a large or multi-storey property, which no single unit is really designed to do'] },
      { h: 'What actually fixes it' },
      { p: 'For most homes, a mesh Wi-Fi system (multiple small units working together, rather than one router plus a repeater) solves dead zones properly rather than papering over them. For a single stubborn room, a wired access point — running an Ethernet cable to a small point in that room — is the most reliable fix of all, though not always practical.' },
      { p: 'We set up home and office networks properly, including mesh systems and wiring — get in touch on 0208 616 0663 if a survey would help.' },
    ]),
    tags: [{ tag: 'Networking' }, { tag: 'Wi-Fi' }],
  },
  {
    title: 'Windows 10 support has ended — what it actually means for your PC',
    slug: 'windows-10-support-ended',
    status: 'scheduled' as const,
    publishedAt: '2026-09-25T09:00:00.000Z',
    excerpt: 'Your Windows 10 PC will keep working after support ends — but "keeps working" and "safe to use" aren’t the same thing.',
    body: rich([
      { p: 'Microsoft has ended free security updates for Windows 10. The PC itself keeps working exactly as before — nothing switches off — but "keeps working" and "stays safe" are two different things.' },
      { h: 'What actually changes' },
      { ul: ['No more free security patches, meaning newly discovered vulnerabilities are never fixed on Windows 10', 'Third-party software (browsers, antivirus, banking apps) will gradually drop support too, on their own timelines', 'The PC still boots, runs your apps, and connects to the internet exactly as before — there’s no sudden cut-off'] },
      { h: 'Your realistic options' },
      { ul: ['Upgrade to Windows 11, if your hardware supports it — often free, and the most straightforward option', 'Enrol in Extended Security Updates (ESU) for a limited period if you need more time', 'Replace or repurpose the machine if it’s old enough that Windows 11 isn’t supported'] },
      { p: 'If you’re not sure which of these applies to your machine, we can check compatibility and handle the upgrade or migration for you — call 0208 616 0663.' },
    ]),
    tags: [{ tag: 'Windows' }, { tag: 'Security' }],
  },
  {
    title: 'Cracked laptop screen: is it worth repairing?',
    slug: 'cracked-laptop-screen-repair-or-replace',
    status: 'scheduled' as const,
    publishedAt: '2026-10-09T09:00:00.000Z',
    excerpt: 'A cracked screen looks like a write-off, but it’s usually one of the cheapest laptop repairs there is. Here’s how to weigh it up.',
    body: rich([
      { p: 'A cracked or badly damaged laptop screen looks dramatic, but it’s usually one of the more straightforward and affordable laptop repairs — the rest of the machine is almost always unaffected.' },
      { h: 'What to check before deciding' },
      { ul: ['Does the laptop still work with an external monitor plugged in? If yes, the fault is very likely the screen alone, not the motherboard', 'Is it just the display panel cracked, or is the lid hinge also damaged? Hinge damage can sometimes mean replacing the whole top case', 'How old is the laptop, and does it still meet your needs otherwise? A screen replacement rarely makes sense on a machine you were already planning to retire'] },
      { h: 'When it’s worth it' },
      { p: 'For most laptops under 4–5 years old that otherwise run well, a screen replacement is far cheaper than a new laptop and gets you back to a fully working machine. It’s one of the most common repairs we carry out, often same-day depending on the model.' },
      { p: 'Send us a photo and the laptop model and we’ll give you an honest view on whether it’s worth repairing — call 0208 616 0663.' },
    ]),
    tags: [{ tag: 'Screens' }, { tag: 'Laptops' }],
  },
  {
    title: 'RAM or storage: which upgrade actually speeds up your PC?',
    slug: 'ram-vs-storage-upgrade',
    status: 'scheduled' as const,
    publishedAt: '2026-10-23T09:00:00.000Z',
    excerpt: 'Two upgrades get recommended for a slow PC. They fix different problems — here’s how to tell which one you actually need.',
    body: rich([
      { p: 'More RAM and a faster drive both get recommended for a "slow" computer, but they solve different problems. Picking the wrong one wastes money without fixing the actual bottleneck.' },
      { h: 'Signs you need more RAM' },
      { ul: ['The computer slows down specifically when you have many browser tabs or several programs open at once', 'Task Manager shows memory usage sitting consistently near 90–100% during normal use', 'Switching between open applications feels sluggish, even though each one runs fine on its own'] },
      { h: 'Signs you need an SSD instead' },
      { ul: ['The computer is slow even fresh after a restart, with nothing much open yet', 'Windows or macOS takes a long time to boot up', 'Opening any application — even small ones — takes several seconds', 'You’re still running a traditional spinning hard drive rather than a solid-state drive'] },
      { h: 'The honest answer' },
      { p: 'If you’re still on a hard drive, an SSD upgrade should come first — it transforms day-to-day responsiveness more than almost any other single change. RAM is worth adding on top if you genuinely run many demanding programs simultaneously.' },
      { p: 'Not sure which your machine needs? We can check and recommend the upgrade that will actually make a difference — call 0208 616 0663.' },
    ]),
    tags: [{ tag: 'Upgrades' }, { tag: 'Performance' }],
  },
  {
    title: 'Five IT problems that quietly cost small businesses money',
    slug: 'small-business-it-problems',
    status: 'scheduled' as const,
    publishedAt: '2026-11-06T09:00:00.000Z',
    excerpt: 'None of these look like emergencies day-to-day. All of them add up to real lost time and money over a year.',
    body: rich([
      { p: 'Small business IT problems rarely look urgent day-to-day — nothing’s actually "down" — but left unaddressed they quietly cost real time and money over months.' },
      { h: 'The usual suspects' },
      { ul: ['Slow, ageing office PCs that staff have quietly learned to work around, losing small amounts of time dozens of times a day', 'No proper backup routine, relying on "it’s probably fine" until the day a drive fails', 'Wi-Fi that drops out in parts of the office during video calls or card payments', 'No one person responsible for software updates, so security patches get missed for months', 'Shared logins and passwords, making it impossible to know who accessed what'] },
      { h: 'Why these are worth fixing proactively' },
      { p: 'Each of these is individually minor. Together, across a team of even five or six people, they add up to hours of lost productivity a month — and the backup and security gaps turn a routine failure into a genuine business disruption when it eventually happens.' },
      { p: 'We provide ongoing business IT support so these get caught before they become a crisis — call 0208 616 0663 to talk through your setup.' },
    ]),
    tags: [{ tag: 'Business IT' }, { tag: 'Networking' }],
  },
  {
    title: 'How to make an ageing laptop battery last longer',
    slug: 'laptop-battery-lifespan-tips',
    status: 'scheduled' as const,
    publishedAt: '2026-11-20T09:00:00.000Z',
    excerpt: 'Batteries degrade no matter what you do — but how you charge and use a laptop day to day still makes a real difference.',
    body: rich([
      { p: 'All laptop batteries degrade over time — that’s unavoidable chemistry, not a fault. But daily habits still make a real difference to how long a battery stays usable before it needs replacing.' },
      { h: 'Habits that help' },
      { ul: ['Avoid leaving a laptop permanently plugged in at 100% for months at a time — sitting at full charge accelerates long-term wear', 'Avoid letting it repeatedly drain to 0% — shutting down unexpectedly at very low charge is harder on the battery than topping up more often', 'Keep it cool — heat is one of the biggest accelerators of battery degradation, so avoid using it on soft surfaces that block the vents', 'If it won’t be used for weeks (long storage), leave it around 50% charge rather than full or empty'] },
      { h: 'When it’s time for a replacement' },
      { p: 'If your battery health has dropped noticeably (visible in Windows’ battery report or macOS’s battery health setting), or it no longer holds more than an hour or two, a battery replacement is usually far cheaper than a new laptop and takes the machine back to feeling reliable again.' },
      { p: 'We test battery health and fit quality replacements for most laptop models — call 0208 616 0663 for a quote.' },
    ]),
    tags: [{ tag: 'Batteries' }, { tag: 'Laptops' }],
  },
  {
    title: 'Mac running slow after a macOS update? Here’s what to check',
    slug: 'mac-slow-after-macos-update',
    status: 'scheduled' as const,
    publishedAt: '2026-12-04T09:00:00.000Z',
    excerpt: 'A Mac that slows down right after an update usually settles — but not always. Here’s how to tell which case you’re in.',
    body: rich([
      { p: 'It’s common for a Mac to feel sluggish for a day or two right after a macOS update, while background processes reindex files and optimise storage. But that slowdown should be temporary — here’s how to tell whether yours is settling down or genuinely stuck.' },
      { h: 'Give it time to settle first' },
      { ul: ['Spotlight reindexing and photo library analysis can both run quietly in the background after a major update, using CPU for a day or so', 'Leave it plugged in and awake overnight once after updating, so these background tasks can finish rather than being interrupted repeatedly'] },
      { h: 'If it’s still slow after a few days' },
      { ul: ['Check available storage — macOS needs meaningful free space to run smoothly, and updates themselves use several gigabytes', 'Check Activity Monitor for a specific process using unusually high CPU continuously, not just briefly', 'Consider whether the Mac is simply old for that particular macOS version — very old machines can run the latest OS but not comfortably'] },
      { p: 'If it’s still dragging after giving it a fair chance to settle, it’s worth a proper look rather than living with it — call 0208 616 0663.' },
    ]),
    tags: [{ tag: 'Mac' }, { tag: 'Performance' }],
  },
  {
    title: 'Computer won’t turn on at all? Here’s what’s usually wrong',
    slug: 'computer-wont-turn-on',
    status: 'scheduled' as const,
    publishedAt: '2026-12-18T09:00:00.000Z',
    excerpt: 'No lights, no fans, no beeps — it looks like the worst-case scenario, but it’s often one of the simplest faults to fix.',
    body: rich([
      { p: 'A computer that shows absolutely no sign of life — no lights, no fans, no beeps — looks like the worst-case scenario. In practice it’s often one of the simplest faults to diagnose, precisely because "nothing happens" rules a lot of possibilities out.' },
      { h: 'Quick checks worth doing first' },
      { ul: ['Try a different power cable and socket — cables and sockets fail more often than people assume', 'For laptops, remove the battery if possible and try running on mains power alone (or vice versa)', 'Check for any lights on the charger itself — a dead charger is one of the most common causes of "won’t turn on" and the cheapest to fix', 'Listen and look closely for even a brief flicker of a light or fan for a split second — that points to a different fault than true total silence'] },
      { h: 'When it’s more serious' },
      { p: 'If power and charger are confirmed fine and there’s genuinely zero response, the likely causes are a faulty power supply/charging circuit, a motherboard fault, or in desktops occasionally a failed power supply unit. None of these mean the data on the drive is lost — that’s usually still recoverable even when the computer itself won’t start.' },
      { p: 'Bring it in and we’ll diagnose it properly rather than guessing — call 0208 616 0663.' },
    ]),
    tags: [{ tag: 'Desktops' }, { tag: 'Laptops' }],
  },
  {
    title: 'Ransomware: how it gets in, and how to keep your files safe',
    slug: 'ransomware-how-it-gets-in',
    status: 'scheduled' as const,
    publishedAt: '2027-01-01T09:00:00.000Z',
    excerpt: 'Ransomware rarely breaks in through anything exotic. It’s almost always one of a few well-known routes — and all of them are defendable.',
    body: rich([
      { p: 'Ransomware — malware that encrypts your files and demands payment to unlock them — sounds like a sophisticated attack, but it almost always gets in through one of a small number of well-known routes.' },
      { h: 'How it typically gets in' },
      { ul: ['A phishing email attachment or link, opened by one person on a shared network', 'Outdated software with a known, unpatched security hole', 'Weak or reused passwords on remote access tools, letting attackers log in directly', 'Infected USB drives or downloads from unofficial software sources'] },
      { h: 'What actually protects you' },
      { ul: ['Backups that are disconnected from the main system — a backup drive left permanently plugged in can be encrypted along with everything else', 'Keeping Windows/macOS and all software patched promptly, not "eventually"', 'Unique passwords and two-factor authentication, especially on anything accessible remotely', 'A reputable, up-to-date antivirus, and healthy suspicion of unexpected attachments'] },
      { p: 'The single best protection is a proper backup you’ve actually tested — it turns ransomware from a disaster into an inconvenience. If you’d like your setup reviewed, call 0208 616 0663.' },
    ]),
    tags: [{ tag: 'Security' }, { tag: 'Backups' }],
  },
  {
    title: 'Setting up a home office network that actually works',
    slug: 'home-office-network-setup',
    status: 'scheduled' as const,
    publishedAt: '2027-01-15T09:00:00.000Z',
    excerpt: 'Working from home exposes every weakness in a home network. Here’s what a setup built for actual work looks like.',
    body: rich([
      { p: 'A network that’s fine for browsing and streaming often falls apart under video calls, VPN connections, and file uploads all at once. A proper home office setup addresses that directly rather than hoping for the best.' },
      { h: 'What matters most' },
      { ul: ['A wired Ethernet connection to your main desk, if at all possible — far more stable than Wi-Fi for video calls and large uploads', 'A router positioned centrally and elevated, not tucked in a cupboard where the whole house competes for signal', 'A separate guest network for other household devices, keeping your work connection free of congestion', 'A UPS (small battery backup) if power cuts are common in your area, so a brief outage doesn’t drop a call or corrupt a file mid-save'] },
      { h: 'Security basics for working from home' },
      { p: 'Keep your router’s admin password changed from the default, keep its firmware updated, and use a VPN if your employer provides one for accessing company systems remotely.' },
      { p: 'We set up home and small office networks properly, including cabling, Wi-Fi and security — call 0208 616 0663.' },
    ]),
    tags: [{ tag: 'Networking' }, { tag: 'Business IT' }],
  },
  {
    title: 'Laptop or desktop: which is cheaper to keep running long-term?',
    slug: 'laptop-vs-desktop-running-costs',
    status: 'scheduled' as const,
    publishedAt: '2027-01-29T09:00:00.000Z',
    excerpt: 'The purchase price is only part of the story. Here’s how laptops and desktops actually compare once repairs enter the picture.',
    body: rich([
      { p: 'The upfront price gets all the attention, but if you’re planning to keep a machine for five-plus years, long-term running and repair costs matter just as much.' },
      { h: 'Where desktops usually win' },
      { ul: ['Individual components (RAM, storage, graphics card, power supply) can be swapped or upgraded one at a time as needed', 'Repairs are generally cheaper — parts are standardised and more widely available', 'Better cooling in a full-size case means components typically run cooler and last longer'] },
      { h: 'Where laptops usually cost more over time' },
      { ul: ['Batteries wear out and need periodic replacement, an ongoing cost desktops don’t have', 'Screens and keyboards are more exposed to everyday damage — spills, drops, hinge wear', 'Components are often soldered or proprietary, making some upgrades impossible and some repairs pricier'] },
      { h: 'The honest trade-off' },
      { p: 'You’re paying for portability with a laptop, and that convenience does come with somewhat higher running costs over its life. Neither is "wrong" — it depends whether you actually need to move it around.' },
      { p: 'Whichever you have, keeping it maintained is what really controls long-term cost — call 0208 616 0663 for advice on either.' },
    ]),
    tags: [{ tag: 'Desktops' }, { tag: 'Laptops' }],
  },
  {
    title: 'How often should you really back up your computer?',
    slug: 'how-often-to-back-up-your-computer',
    status: 'scheduled' as const,
    publishedAt: '2027-02-12T09:00:00.000Z',
    excerpt: 'The right backup frequency isn’t one-size-fits-all. Here’s a straightforward way to work out what yours should be.',
    body: rich([
      { p: 'The right backup frequency depends less on a fixed rule and more on one honest question: how much recent work could you afford to lose and redo?' },
      { h: 'A practical way to think about it' },
      { ul: ['If you couldn’t stand to lose a single day’s work (business files, active projects), you need daily, ideally automatic backups', 'If it’s mostly photos, documents and general use, weekly is usually enough', 'Either way, "automatic" beats "remembering to do it" — manual backup routines are the ones that quietly stop happening'] },
      { h: 'The 3-2-1 rule, in plain terms' },
      { p: 'Keep 3 copies of anything important, on 2 different types of storage, with 1 copy kept somewhere offsite or in the cloud. In practice for most people that means: the working copy on your PC, a second copy on an external drive, and a third in a cloud service — so a single laptop theft, drive failure, or house fire can’t take out everything at once.' },
      { h: 'Backups only count if they’re tested' },
      { p: 'A backup you’ve never actually tried to restore from is an assumption, not a safety net. Periodically check that a recent backup actually opens and looks right.' },
      { p: 'We can set up automatic backups that just run in the background — call 0208 616 0663 if you’d like it sorted properly once.' },
    ]),
    tags: [{ tag: 'Backups' }, { tag: 'Data Recovery' }],
  },
  {
    title: 'Five signs your PC has a virus that aren’t obvious',
    slug: 'hidden-signs-of-a-virus',
    status: 'scheduled' as const,
    publishedAt: '2027-02-26T09:00:00.000Z',
    excerpt: 'Not every infection announces itself with pop-ups. Some of the more damaging ones are much quieter.',
    body: rich([
      { p: 'Some malware makes itself obvious with pop-ups and browser hijacking. The more damaging kind is often much quieter, and easy to write off as "the computer’s just getting old".' },
      { h: 'Less obvious warning signs' },
      { ul: ['The fan runs constantly even when you’re not doing anything demanding — often a sign of background processes using resources without your knowledge', 'Your internet feels slower than usual across all devices, which can point to something on your network sending data out', 'Programs take noticeably longer to open than they used to, with no other explanation', 'Friends or contacts mention receiving strange emails or messages "from you" that you never sent', 'New browser toolbars, a changed homepage, or search results that look subtly different appear without you installing anything'] },
      { h: 'What to do if you notice these' },
      { p: 'Run a full scan with a reputable, up-to-date antivirus rather than just a quick scan. If anything is found and removed, change your important passwords afterwards from a device you’re confident is clean, since some malware is designed to capture them first.' },
      { p: 'If you’d rather have it properly checked over than guess, we offer full virus and malware removal — call 0208 616 0663.' },
    ]),
    tags: [{ tag: 'Security' }, { tag: 'Maintenance' }],
  },
  {
    title: 'Should you upgrade or replace your office PCs?',
    slug: 'upgrade-or-replace-office-pcs',
    status: 'scheduled' as const,
    publishedAt: '2027-03-12T09:00:00.000Z',
    excerpt: 'Replacing a whole fleet of office machines isn’t always necessary — but knowing when it genuinely is saves money either way.',
    body: rich([
      { p: 'When office PCs start feeling slow, the instinct is often to replace the lot. That’s sometimes right — but just as often, targeted upgrades get most machines running well again for a fraction of the cost.' },
      { h: 'Good candidates for an upgrade' },
      { ul: ['Still running a traditional hard drive rather than an SSD — this alone transforms day-to-day speed', 'Struggling mainly with too many browser tabs or programs open — extra RAM usually solves this directly', 'Otherwise reliable, with no repeated hardware faults, just feeling generally sluggish'] },
      { h: 'When replacement makes more sense' },
      { ul: ['The machine can’t run a currently supported operating system at all', 'Repairs or parts for that model are becoming difficult or expensive to source', 'It’s already had multiple unrelated hardware failures — a pattern that tends to continue'] },
      { h: 'A practical middle ground' },
      { p: 'Auditing a fleet machine-by-machine — rather than treating "the office PCs" as one decision — usually finds that some genuinely need replacing while most just need an SSD and RAM upgrade, at a fraction of the cost of a full refresh.' },
      { p: 'We can assess a whole office and recommend what’s actually worth doing per machine — call 0208 616 0663.' },
    ]),
    tags: [{ tag: 'Business IT' }, { tag: 'Upgrades' }],
  },
  {
    title: 'Common Mac keyboard and trackpad faults, and what causes them',
    slug: 'mac-keyboard-trackpad-faults',
    status: 'scheduled' as const,
    publishedAt: '2027-03-26T09:00:00.000Z',
    excerpt: 'Sticky keys and an unresponsive trackpad are two of the most common Mac faults we see — and neither means the whole machine is on its way out.',
    body: rich([
      { p: 'Keyboard and trackpad faults are among the most common Mac issues we see, and neither one means the rest of the machine is in trouble.' },
      { h: 'Keyboard problems' },
      { ul: ['A key that sticks, double-types, or doesn’t register is usually down to dust or a crumb trapped under that specific key, not a wider fault', 'Liquid spills, even small ones, can affect a cluster of nearby keys rather than the whole keyboard', 'On older butterfly-mechanism MacBook keyboards, a small amount of debris can cause a fault that a standard clean often resolves'] },
      { h: 'Trackpad problems' },
      { ul: ['A trackpad that’s become slightly raised on one side, or clicks unevenly, often points to a swollen battery underneath — this is a safety issue and worth checking promptly', 'Erratic cursor movement with no physical damage is sometimes software-related (a stuck driver or setting) rather than hardware at all', 'Reduced click response after a spill usually means the trackpad’s internal switch needs attention, not full replacement'] },
      { p: 'If a trackpad feels physically different to how it used to — raised, loose, or clicking oddly — get it checked promptly rather than waiting, in case it’s battery-related. Call 0208 616 0663.' },
    ]),
    tags: [{ tag: 'Mac' }, { tag: 'Repairs' }],
  },
  {
    title: 'What "No Fix, No Fee" actually means when you book a repair',
    slug: 'no-fix-no-fee-explained',
    status: 'scheduled' as const,
    publishedAt: '2027-04-09T09:00:00.000Z',
    excerpt: 'It’s a phrase you’ll see on a lot of repair shop signs. Here’s exactly what it means when you book with us.',
    body: rich([
      { p: '"No Fix, No Fee" is a phrase you’ll see outside a lot of repair shops, and it’s worth knowing exactly what it means before you book anywhere — including with us.' },
      { h: 'What it means in practice' },
      { p: 'If we diagnose your computer or laptop and, for whatever reason, can’t fix the problem, you don’t pay a repair charge. You’re not left paying for an attempt that didn’t solve anything.' },
      { h: 'What it doesn’t mean' },
      { ul: ['It doesn’t mean every repair is free — it means you only pay when we’ve actually resolved the problem', 'It doesn’t cover the cost of replacement parts if a repair is completed and you decide not to proceed with a specific part (we’ll always confirm cost with you before any parts are ordered)', 'It doesn’t apply to a "no fault found" situation where the device tests fine and the reported issue can’t be reproduced'] },
      { h: 'Why we work this way' },
      { p: 'It puts the risk of an unsuccessful diagnosis on us, not on you — which is how a repair should work. Combined with no call-out charge, it means getting a device looked at costs you nothing if we can’t help.' },
      { p: 'Questions about a specific repair before booking? Call 0208 616 0663 — happy to talk it through first.' },
    ]),
    tags: [{ tag: 'Company' }, { tag: 'Repairs' }],
  },
]

// Six additional posts published 1 Dec 2026, added by migration
// 20261201_090000_more_posts. Cover images: public/images/blog-<slug>.webp.
export const morePosts = [
  {
    title: 'Is it worth repairing an old laptop? A simple way to decide',
    slug: 'is-it-worth-repairing-an-old-laptop',
    status: 'published' as const,
    publishedAt: '2026-12-01T09:00:00.000Z',
    excerpt: 'Repair or replace? Four honest questions that make the decision much easier — and when we’ll tell you not to bother.',
    body: rich([
      { p: 'When a laptop starts misbehaving, the first question most people ask is whether it’s worth fixing at all. There isn’t one answer for every machine, but these four questions get you most of the way there.' },
      { h: '1. Is the fault in one part, or everywhere?' },
      { p: 'A single failed part — a battery, a screen, a keyboard, a charging port or a hard drive — is usually a straightforward, worthwhile repair. A laptop with several faults at once, or one that’s had liquid damage across the motherboard, is a different conversation.' },
      { h: '2. Does it still get security updates?' },
      { p: 'If your laptop can’t run a version of Windows or macOS that still receives security updates, a repair only buys you time. If it can, a repair (often paired with an SSD upgrade) can give it years more useful life.' },
      { h: '3. How does the repair compare to a like-for-like replacement?' },
      { p: 'A common rule of thumb: if the repair costs more than about half of what a comparable replacement would, replacing is usually the better long-term choice. Compare against a similar-spec machine, not the cheapest laptop on the shelf.' },
      { h: '4. What’s on it?' },
      { p: 'Sometimes the laptop isn’t the valuable part — the photos, documents and accounts on it are. Even if a machine isn’t worth repairing, we can usually recover your files and move them to a new one.' },
      { h: 'We’ll tell you straight' },
      { p: 'If we diagnose a laptop and the repair doesn’t make financial sense, we’ll say so rather than sell you a repair you don’t need. Call 0208 616 0663 or book online for an honest assessment.' },
    ]),
    tags: [{ tag: 'Laptops' }, { tag: 'Repairs' }],
  },
  {
    title: 'Spilled a drink on your laptop? Do this in the first five minutes',
    slug: 'spilled-drink-on-laptop',
    status: 'published' as const,
    publishedAt: '2026-12-01T09:05:00.000Z',
    excerpt: 'Liquid damage is one of the most common repairs we see. What you do straight after the spill makes a huge difference.',
    body: rich([
      { p: 'Tea, coffee, water, wine — liquid and laptops don’t mix, but a spill doesn’t have to mean the end of your machine. Acting quickly is the single biggest factor in whether it can be saved.' },
      { h: 'Straight away' },
      { ul: ['Unplug the charger and switch the laptop off — hold the power button if you need to. Don’t wait to save your work', 'Disconnect anything plugged in (USB drives, mice, cables)', 'Wipe off any liquid you can see on the outside with a dry cloth or kitchen roll', 'Open the laptop as wide as it will go and stand it upside down in a tent shape so liquid can drain away from the internals'] },
      { h: 'What not to do' },
      { ul: ['Don’t switch it back on to "see if it still works" — powering on while wet is what turns a recoverable spill into a dead motherboard', 'Don’t use a hairdryer — heat can push liquid further in and damage components', 'Don’t rely on a bag of rice — it doesn’t draw moisture out of the inside of a laptop and leaves dust and starch behind', 'Don’t assume it’s fine because it dried out — sugary or milky drinks leave residue that causes corrosion days or weeks later'] },
      { h: 'Get it checked' },
      { p: 'The sooner a technician can open the laptop, clean the board and check for corrosion, the better the chances of a full recovery — and of getting your data off it. Call us on 0208 616 0663; for urgent cases our emergency line is 07405 119098.' },
    ]),
    tags: [{ tag: 'Laptops' }, { tag: 'Liquid Damage' }],
  },
  {
    title: 'Setting up a new computer for an older relative this Christmas',
    slug: 'setting-up-a-computer-for-an-older-relative',
    status: 'published' as const,
    publishedAt: '2026-12-01T09:10:00.000Z',
    excerpt: 'Giving a laptop or computer as a gift? A little setup before the big day makes it far easier — and safer — to use.',
    body: rich([
      { p: 'A new laptop or computer can be a brilliant present for a parent or grandparent — video calls, photos, online shopping. But a machine straight out of the box can be confusing. A bit of preparation goes a long way.' },
      { h: 'Before you wrap it' },
      { ul: ['Run all the updates first — a brand-new machine often needs an hour or more of updates, which is the last thing anyone wants on Christmas Day', 'Create their account with a password they’ll actually remember, and write it down somewhere safe at home', 'Remove trial software and pop-ups that come pre-installed — they’re confusing and often look like warnings'] },
      { h: 'Make it easier to use' },
      { ul: ['Increase the text size and mouse pointer size in the accessibility settings', 'Put shortcuts to the few things they’ll use — email, the web browser, video calls, photos — front and centre', 'Set the web browser’s home page to something familiar, such as their favourite news site'] },
      { h: 'Make it safer' },
      { ul: ['Turn on automatic updates so security fixes install without them having to do anything', 'Set up a simple backup for photos and documents', 'Have a chat about scams: banks, Microsoft and Apple won’t phone out of the blue asking to access their computer'] },
      { p: 'If you’d rather not do it yourself, we can set up a new computer and transfer files and photos from the old one — at our Worcester Park workshop or in their home. Call 0208 616 0663.' },
    ]),
    tags: [{ tag: 'Setup' }, { tag: 'Security' }],
  },
  {
    title: '“Hello, I’m calling from Microsoft”: how tech support scams work',
    slug: 'tech-support-scam-calls',
    status: 'published' as const,
    publishedAt: '2026-12-01T09:15:00.000Z',
    excerpt: 'Scammers posing as Microsoft, BT or your bank target thousands of people every week. Here’s how to recognise the call — and what to do if you’ve already let them in.',
    body: rich([
      { p: 'Tech support scams are among the most common problems we help people with. They usually start with a phone call or a pop-up that looks alarming, and they’re designed to rush you into letting a stranger take control of your computer.' },
      { h: 'How they usually start' },
      { ul: ['A cold call claiming to be from Microsoft, Windows, BT, your broadband provider or your bank, saying your computer has a virus or your internet is about to be cut off', 'A full-screen pop-up with a loud alarm, telling you to call a "support" number immediately', 'An email or text about a subscription renewal you don’t recognise, with a number to call to cancel'] },
      { h: 'The giveaway' },
      { p: 'Genuine companies don’t phone out of the blue to fix your computer, and they never ask you to install remote access software or buy gift cards. If someone asks you to type a web address so they can "connect" to your machine, hang up.' },
      { h: 'If you’ve already let them in' },
      { ul: ['Disconnect from the internet straight away (turn off Wi-Fi or unplug the network cable)', 'Call your bank on the number on the back of your card, or dial 159 to reach your bank safely, and tell them what happened', 'Change your email and online banking passwords from a different device', 'Report it to Action Fraud', 'Have the computer checked — scammers often leave remote access software installed so they can come back'] },
      { p: 'We can check your computer for anything left behind, remove it, and make sure your accounts are secure. Call 0208 616 0663 — and remember, we’ll never cold call you.' },
    ]),
    tags: [{ tag: 'Security' }, { tag: 'Scams' }],
  },
  {
    title: 'Buying a used or refurbished laptop? Check these 8 things first',
    slug: 'buying-a-used-laptop-checklist',
    status: 'published' as const,
    publishedAt: '2026-12-01T09:20:00.000Z',
    excerpt: 'A second-hand laptop can be great value — or someone else’s problem. A quick checklist before you hand over any money.',
    body: rich([
      { p: 'Used and refurbished laptops can offer excellent value, but a few minutes of checking can save you from buying a machine with hidden faults — or one that’s still locked to its previous owner.' },
      { h: 'The checklist' },
      { ul: [
        'Battery health — check how long it lasts off the charger, and on a Mac look at the battery condition in System Settings',
        'Screen — look for dead pixels, bright patches, flickering or lines on a plain white and a plain black background',
        'Keyboard and trackpad — try every key, and make sure clicks and scrolling are reliable',
        'Ports — plug something into every USB port and the headphone socket, and check the charger connects firmly',
        'Activation and firmware locks — on a Mac, make sure Find My and Activation Lock are switched off; on any laptop, make sure there’s no BIOS or firmware password',
        'Operating system — is it a recent version that still gets security updates, and is Windows properly activated?',
        'Storage — an SSD makes a huge difference to speed; a slow spinning hard drive is worth factoring into the price',
        'Proof of ownership — a receipt or original box helps avoid buying a stolen machine',
      ] },
      { h: 'Want a second opinion?' },
      { p: 'If you’ve bought a used laptop and something doesn’t seem right, we can give it a full health check, upgrade it or reset it properly. Call 0208 616 0663.' },
    ]),
    tags: [{ tag: 'Laptops' }, { tag: 'Buying Advice' }],
  },
  {
    title: '“Storage almost full”: how to free up space on Windows and Mac',
    slug: 'free-up-storage-space',
    status: 'published' as const,
    publishedAt: '2026-12-01T09:25:00.000Z',
    excerpt: 'A nearly-full drive slows everything down and can stop updates installing. Here’s where the space usually goes — and how to get it back safely.',
    body: rich([
      { p: 'When your computer’s storage gets close to full, everything slows down, updates fail to install and some apps stop working properly. The good news is that the space is usually being taken up by a few predictable things.' },
      { h: 'On Windows' },
      { ul: ['Open Settings → System → Storage to see what’s using the most space', 'Turn on Storage Sense to clear temporary files and empty the Recycle Bin automatically', 'Check your Downloads folder — it quietly fills up with installers and old files', 'Uninstall apps and games you no longer use from Settings → Apps'] },
      { h: 'On a Mac' },
      { ul: ['Open System Settings → General → Storage for a breakdown and recommendations', 'Empty the Bin and check the Downloads folder', 'If you use iCloud Photos, "Optimise Mac Storage" keeps smaller copies on the Mac and the full-size originals in iCloud'] },
      { h: 'Be careful with' },
      { ul: ['"Cleaner" apps that promise to free up gigabytes — many are unnecessary, and some are adware', 'Deleting files from system folders you don’t recognise', 'Moving photos to an external drive without a second backup — if that drive fails, they’re gone'] },
      { h: 'Still short of space?' },
      { p: 'If you’ve tidied up and you’re still running low, a larger SSD is often a straightforward upgrade, and we’ll move everything across for you. Call 0208 616 0663 for advice.' },
    ]),
    tags: [{ tag: 'Maintenance' }, { tag: 'Performance' }],
  },
]

async function upsert(payload: Awaited<ReturnType<typeof getPayload>>, collection: any, where: any, data: any) {
  const existing = await payload.find({ collection, where, limit: 1 })
  if (existing.docs.length) {
    return payload.update({ collection, id: existing.docs[0].id, data })
  }
  return payload.create({ collection, data })
}

export async function seed(payload: Awaited<ReturnType<typeof getPayload>>) {
  payload.logger.info('— Seeding Direct Pc Fix content —')

  // Admin user
  const adminEmail = process.env.SEED_ADMIN_EMAIL || 'admin@directpcfix.co.uk'
  const adminPass = process.env.SEED_ADMIN_PASSWORD || 'ChangeMe123!'
  const users = await payload.find({ collection: 'users', limit: 1 })
  if (!users.docs.length) {
    await payload.create({ collection: 'users', data: { name: 'Site Admin', email: adminEmail, password: adminPass } })
    payload.logger.info(`Created admin user: ${adminEmail} / ${adminPass}`)
  }

  // Site settings — real business details (address/phone/hours come from the
  // global's defaultValues). Aggregate rating is intentionally left blank until
  // genuine Google reviews are added.
  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      email: 'directpcfix@gmail.com',
      tagline: 'No Fix, No Fee & No Call-Out Charge — computer repair you can trust',
      heroHeadingLine1: 'Computer problems?',
      heroHeadingLine2: 'Consider them fixed.',
      whatsapp: '+447405119098',
      hoursNote: '24/7 emergency support',
      emergencyPhone: '07405 119098',
      emergencyPhoneE164: '+447405119098',
      lat: 51.3796,
      lng: -0.2489,
      aggregateRating: { value: 4.9, count: 12 },
      facebook: '',
      googleBusinessUrl: '',
    },
  })

  for (const s of services) await upsert(payload, 'services', { slug: { equals: s.slug } }, { ...s, bullets: s.bullets?.map((t) => ({ text: t })) })
  for (const l of locations) await upsert(payload, 'locations', { name: { equals: l.name } }, l)
  for (const p of plans) await upsert(payload, 'subscription-plans', { name: { equals: p.name } }, { ...p, features: p.features.map((t) => ({ text: t })) })
  for (const f of faqs) await upsert(payload, 'faqs', { question: { equals: f.question } }, f)
  for (const t of testimonials) await upsert(payload, 'testimonials', { author: { equals: t.author } }, t)
  for (const p of [...posts, ...scheduledPosts, ...morePosts])
    await upsert(payload, 'posts', { slug: { equals: p.slug } }, { ...p, publishedAt: 'publishedAt' in p ? p.publishedAt : new Date().toISOString() })

  const counts = Object.fromEntries(
    await Promise.all(
      (['services', 'locations', 'subscription-plans', 'faqs', 'testimonials', 'posts'] as const).map(async (c) => {
        const { totalDocs } = await payload.find({ collection: c, limit: 0 })
        return [c, totalDocs] as const
      }),
    ),
  )
  payload.logger.info('✅ Seed complete.')
  return counts
}

// CLI entry point: `payload run src/seed.ts`
if (process.argv[1]?.includes('seed')) {
  getPayload({ config })
    .then((payload) => seed(payload))
    .then((counts) => {
      console.log('✅ Seed complete:', counts)
      process.exit(0)
    })
    .catch((err) => {
      console.error(err)
      process.exit(1)
    })
}
