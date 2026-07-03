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
  for (const p of posts) await upsert(payload, 'posts', { slug: { equals: p.slug } }, { ...p, publishedAt: new Date().toISOString() })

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
