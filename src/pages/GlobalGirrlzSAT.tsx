import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  X,
  Globe2,
  Image as ImageIcon,
  Lock,
  Moon,
  Orbit,
  Satellite,
  Users,
  Wrench,
} from 'lucide-react';

const STATS = [
  { value: '108', label: 'Countries' },
  { value: '12,000+', label: 'Girls' },
  { value: '10U', label: 'CubeSat' },
  { value: '6', label: 'Continents' },
];

type Payload = {
  name: string;
  country: string;
  flag: string;
  institution?: string;
  description: string;
};

const PAYLOADS: Payload[] = [
  {
    name: 'The Linden',
    country: 'Latvia',
    flag: 'lv',
    institution: 'SMW Engineering',
    description:
      'A materials science experiment studying the performance of coated structural metal in the harsh environment of space.',
  },
  {
    name: 'Rayman Sail',
    country: 'Egypt',
    flag: 'eg',
    institution: 'Egyptian Space Agency (EgSA)',
    description:
      'A drag-sail technology demonstration exploring sustainable satellite deorbiting and space debris mitigation.',
  },
  {
    name: 'ASPIRE 1 & ASPIRE 2',
    country: 'United States of America',
    flag: 'us',
    institution: 'University of South Alabama',
    description:
      'Two space-facing cameras designed for space-domain awareness and the observation of objects in the space environment.',
  },
  {
    name: 'The Malya',
    country: 'Australia',
    flag: 'au',
    institution: 'Australian Astronomical Optics, Macquarie University',
    description:
      'An infrared imaging payload designed to explore thermal imaging technology from space.',
  },
  {
    name: 'The Edelweiss',
    country: 'Switzerland',
    flag: 'ch',
    institution: '2H5',
    description:
      'An innovative graphene-based magnetometer experiment designed to study magnetic fields in the space environment.',
  },
  {
    name: 'Luzinha’s Backpack',
    country: 'Philippines',
    flag: 'ph',
    institution: 'Indiana Aerospace University',
    description:
      'A scientific experiment focused on radiation monitoring and understanding the space environment.',
  },
  {
    name: 'Radiation Monitoring',
    country: 'Portugal',
    flag: 'pt',
    description: 'A scientific contribution focused on studying radiation exposure in orbit.',
  },
  {
    name: 'AI Computing Experiment',
    country: 'Brazil',
    flag: 'br',
    description:
      'An experimental payload exploring the application of artificial intelligence and onboard computing in space.',
  },
  {
    name: 'Meenal & Cuckoo',
    country: 'India',
    flag: 'in',
    institution: 'Space Kidz India',
    description:
      'Indigenous payload contributions encompassing Earth observation imaging and experimental S-band communication technology.',
  },
];

const SPECS: [string, string][] = [
  ['Satellite name', 'GlobalGirrlzSAT'],
  ['Satellite configuration', '10U CubeSat'],
  ['Developed by', 'Space Kidz India'],
  ['Owner and operator', 'SKI STAR Foundation'],
  ['Satellite mass', 'Approximately 10 kg'],
  ['Orbital configuration', 'Low Earth Orbit (LEO)'],
  ['Intended mission life', '2 years'],
  ['Power source', 'Deployable solar panels'],
  ['Mission type', 'Educational, scientific and technology demonstration'],
  ['Launch vehicle', "ISRO's SSLV"],
];

type AlbumPhoto = { src: string; alt: string };

type GalleryAlbum = {
  title: string;
  text: string;
  icon: typeof Satellite;
  // First photo is the album cover. Add more photos to an album by adding to this list.
  images: AlbumPhoto[];
  // Spans two card widths with a larger cover.
  wide?: boolean;
};

const GALLERY: GalleryAlbum[] = [
  {
    title: 'The Satellite',
    text: 'Actual satellite photographs from different angles',
    icon: Satellite,
    images: [
      {
        src: '/img/globalgirrlzsat-satellite-1.jpg',
        alt: 'GlobalGirrlzSAT 10U CubeSat, front view with antennas deployed',
      },
    ],
  },
  {
    title: 'Engineering & Integration',
    text: 'Satellite assembly and testing photographs',
    icon: Wrench,
    images: [
      {
        src: '/img/globalgirrlzsat-engineering-4.jpg',
        alt: 'Girls in cleanroom coats assembling the satellite frame and circuit boards at an anti-static workbench',
      },
      {
        src: '/img/globalgirrlzsat-engineering-5.jpg',
        alt: 'Participants from different countries fitting panels onto the satellite structure together',
      },
      {
        src: '/img/globalgirrlzsat-engineering-1.jpg',
        alt: 'Engineer wiring a deployment mechanism with labelled test leads during integration',
      },
      {
        src: '/img/globalgirrlzsat-engineering-2.jpg',
        alt: 'Overhead view of participants working in teams at integration tables',
      },
      {
        src: '/img/globalgirrlzsat-engineering-3.jpg',
        alt: 'Participants and mentors testing electronics on a laptop at an anti-static workbench',
      },
      {
        src: '/img/globalgirrlzsat-engineering-6.jpg',
        alt: 'Satellite parts laid out before integration: structure panels, solar panels, circuit boards and antennas',
      },
    ],
  },
  {
    title: 'The Global Team',
    wide: true,
    text: 'International collaborators and student participation',
    icon: Users,
    images: [
      {
        src: '/img/globalgirrlzsat-team.jpg',
        alt: 'Mission ShakthiSAT participants from around the world at Gautam Buddha University, 19th Foundation Day',
      },
    ],
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6 },
};

const Section = ({
  number,
  title,
  children,
  tinted = false,
}: {
  number: string;
  title: string;
  children: ReactNode;
  tinted?: boolean;
}) => (
  <section className={tinted ? 'bg-[#0b0b0c] border-y border-white/5' : ''}>
    <motion.div {...fadeUp} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
      <p className="text-sm font-semibold tracking-wide text-[#2997ff] mb-3">{number}</p>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white mb-10 max-w-3xl">
        {title}
      </h2>
      {children}
    </motion.div>
  </section>
);

const Prose = ({ children }: { children: ReactNode }) => (
  <div className="space-y-5 text-lg leading-relaxed text-white/70 max-w-3xl">{children}</div>
);

const GlobalGirrlzSAT = () => {
  const [viewer, setViewer] = useState<{ images: AlbumPhoto[]; index: number; title: string } | null>(null);
  const closeViewer = useCallback(() => setViewer(null), []);
  const stepViewer = useCallback(
    (dir: 1 | -1) =>
      setViewer((v) =>
        v ? { ...v, index: (v.index + dir + v.images.length) % v.images.length } : v,
      ),
    [],
  );

  // Keyboard: Esc closes, arrows flip; keep the page behind from scrolling.
  useEffect(() => {
    if (!viewer) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeViewer();
      if (e.key === 'ArrowRight') stepViewer(1);
      if (e.key === 'ArrowLeft') stepViewer(-1);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [viewer, closeViewer, stepViewer]);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title =
      'Mission Shakthi – GlobalGirrlzSAT | One Satellite. 108 Nations. 12,000 Girls. | Space Kidz India';
  }, []);

  return (
    <main className="bg-black text-white">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-sm font-semibold tracking-[0.2em] uppercase text-white/50 mb-4">
              Mission Shakthi
            </p>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-semibold text-white mb-6">
              GlobalGirrlzSAT
            </h1>
            <p className="text-2xl sm:text-3xl text-white/90 leading-snug mb-6">
              One Satellite. 108 Nations. 12,000 Girls. One Global Dream.
            </p>
            <p className="text-base text-white/50">
              An initiative by Space Kidz India <span className="mx-2 text-white/30">|</span> A
              Prelude to Mission ShakthiSAT
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mx-auto w-full max-w-md"
          >
            <img
              src="/img/globalgirrlzsat-patch.jpg"
              alt="Mission Shakthi – Global GirrlzSAT mission patch"
              width={900}
              height={900}
              className="w-full h-auto rounded-3xl"
            />
          </motion.div>
        </div>

        {/* Stats */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px overflow-hidden rounded-3xl bg-white/10">
            {STATS.map((s) => (
              <div key={s.label} className="bg-[#0b0b0c] px-6 py-8 text-center">
                <p className="text-4xl sm:text-5xl font-semibold text-white">{s.value}</p>
                <p className="mt-2 text-sm text-white/50">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section number="01" title="About GlobalGirrlzSAT" tinted>
        <Prose>
          <p>
            GlobalGirrlzSAT is an international educational and scientific satellite mission by Space
            Kidz India, under SKI STAR Foundation, envisioned as a prelude to the ambitious lunar
            mission, Mission ShakthiSAT.
          </p>
          <p>
            Designed to empower aspiring girls around the world, GlobalGirrlzSAT brings
            together young minds, universities, space agencies, researchers and technology
            organisations from across the world on a common platform for space exploration and
            scientific innovation.
          </p>
          <p>
            The satellite is an indigenously developed 10U CubeSat, designed to operate in Low Earth
            Orbit (LEO), carrying a diverse collection of internationally contributed scientific
            payloads and technology demonstration experiments.
          </p>
          <p>
            Through GlobalGirrlzSAT, young girls are given an opportunity to experience real-world
            space science, satellite engineering, scientific research and space-based data analysis,
            inspiring them to become the next generation of scientists, engineers and space
            explorers.
          </p>
        </Prose>
      </Section>

      <Section number="02" title="A Global Collaboration Beyond Borders">
        <Prose>
          <p>
            GlobalGirrlzSAT represents the power of international collaboration, bringing together
            scientific experiments and technological innovations from six continents aboard a single
            satellite.
          </p>
          <p>
            By uniting academic institutions, space agencies and technology organisations, the
            mission creates a shared platform for scientific discovery, knowledge exchange and space
            education.
          </p>
        </Prose>
        <p className="mt-10 text-2xl sm:text-3xl font-semibold text-white max-w-3xl">
          It is a testament to what humanity can achieve when science transcends geographical
          boundaries.
        </p>
      </Section>

      <Section number="03" title="International Payloads and Collaborating Institutions" tinted>
        <Prose>
          <p>
            GlobalGirrlzSAT carries a unique collection of scientific payloads contributed by
            international universities, space agencies and technology organisations. Each payload
            serves a distinct scientific or technological purpose, enabling research in the space
            environment.
          </p>
        </Prose>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PAYLOADS.map((p) => (
            <div
              key={p.name}
              className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-white/20"
            >
              <div className="flex items-center gap-3 mb-5">
                <img
                  src={`/flags/${p.flag}.png`}
                  alt={`Flag of ${p.country}`}
                  width={36}
                  height={24}
                  loading="lazy"
                  className="w-9 h-6 rounded-[4px] object-cover ring-1 ring-white/15"
                />
                <span className="text-sm text-white/50">{p.country}</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-1">{p.name}</h3>
              {p.institution && <p className="text-sm text-[#2997ff] mb-3">{p.institution}</p>}
              <p className="text-white/65 leading-relaxed mt-auto pt-2">{p.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section number="04" title="Meet the Satellite">
        <p className="text-2xl sm:text-3xl font-semibold text-white mb-6 max-w-3xl">
          Indigenously engineered in India. Powered by global collaboration.
        </p>
        <Prose>
          <p>
            GlobalGirrlzSAT combines indigenous satellite engineering with international scientific
            innovation. Its semi-autonomous architecture is designed to conduct multiple scientific
            experiments in orbit while demonstrating reliable spacecraft operations and responsible
            space exploration.
          </p>
        </Prose>
        {/* Photo column width chosen so the two stacked squares match the table height */}
        <div className="mt-12 grid lg:grid-cols-[minmax(0,1fr)_272px] gap-8 items-start">
          <div className="overflow-hidden rounded-3xl border border-white/10">
            <table className="w-full text-left">
              <caption className="sr-only">Satellite specifications</caption>
              <thead>
                <tr className="bg-white/[0.04]">
                  <th className="px-5 py-4 text-sm font-semibold text-white/60">Satellite specifications</th>
                  <th className="px-5 py-4 text-sm font-semibold text-white/60">Details</th>
                </tr>
              </thead>
              <tbody>
                {SPECS.map(([k, v]) => (
                  <tr key={k} className="border-t border-white/10">
                    <td className="px-5 py-4 text-white/55 align-top">{k}</td>
                    <td className="px-5 py-4 text-white font-medium">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <figure>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
              {[
                { src: '/img/globalgirrlzsat-satellite-1.jpg', alt: 'GlobalGirrlzSAT 10U CubeSat with antennas and side solar panel deployed, front view' },
                { src: '/img/globalgirrlzsat-satellite-2.jpg', alt: 'GlobalGirrlzSAT 10U CubeSat with deployable solar panels open, rear view' },
              ].map((img) => (
                <a
                  key={img.src}
                  href={img.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    width={800}
                    height={800}
                    loading="lazy"
                    className="block w-full h-auto transition-transform duration-500 group-hover:scale-105"
                  />
                </a>
              ))}
            </div>
            <figcaption className="mt-4 flex items-center gap-2 text-sm text-white/50">
              <Satellite className="w-4 h-4" aria-hidden="true" />
              GlobalGirrlzSAT, the 10U CubeSat developed by Space Kidz India
            </figcaption>
          </figure>
        </div>
      </Section>

      <Section number="05" title="Journey to Space — Powered by ISRO's SSLV" tinted>
        <Prose>
          <p>
            GlobalGirrlzSAT is planned to embark on its journey into space aboard the Small
            Satellite Launch Vehicle (SSLV), developed by the Indian Space Research Organisation
            (ISRO), from the Satish Dhawan Space Centre, Sriharikota, India.
          </p>
          <p>
            The SSLV is designed specifically for launching small satellites into orbit, offering an
            efficient and flexible platform for scientific, commercial and educational space
            missions.
          </p>
          <p>
            The launch of GlobalGirrlzSAT will mark a significant milestone in Mission ShakthiSAT's
            journey towards lunar exploration, carrying the dreams of aspiring girls around the world
            and the collective scientific contributions of nations across the world.
          </p>
        </Prose>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-px overflow-hidden rounded-3xl bg-white/10">
          {[
            { label: 'Launch vehicle', value: 'ISRO SSLV' },
            { label: 'Launch site', value: 'Sriharikota, India' },
            { label: 'Destination', value: 'Low Earth Orbit' },
          ].map((x) => (
            <div key={x.label} className="bg-black px-6 py-7">
              <p className="text-sm text-white/50">{x.label}</p>
              <p className="mt-1 text-xl font-semibold text-white">{x.value}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section number="06" title="Beyond Science — Special Surprises Onboard">
        <p className="text-2xl sm:text-3xl font-semibold text-white mb-10">
          Not Everything Onboard Has Been Revealed.
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {['01', '02', '03', '04'].map((n) => (
            <div
              key={n}
              className="flex aspect-square flex-col items-center justify-center rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent text-center"
            >
              <Lock className="w-8 h-8 text-white/40 mb-4" aria-hidden="true" />
              <p className="text-sm font-semibold tracking-[0.2em] text-white">SECRET {n}</p>
              <p className="mt-1 text-sm text-white/40">To be revealed</p>
            </div>
          ))}
        </div>
        <Prose>
          <p className="text-white font-medium">Some secrets are destined for the stars.</p>
          <p>
            GlobalGirrlzSAT carries more than scientific instruments and technological innovations.
            Hidden within the satellite are a few extraordinary surprises that will make its journey
            into space even more memorable.
          </p>
          <p>
            These special additions will be unveiled as the mission progresses, adding an element of
            excitement, curiosity and inspiration to this remarkable global endeavour.
          </p>
          <p className="text-white font-medium">What could be travelling beyond Earth?</p>
          <p>Stay tuned as we reveal the secrets of GlobalGirrlzSAT.</p>
        </Prose>
        <p className="mt-8 text-xl font-semibold text-[#2997ff]">The countdown to discovery has begun.</p>
      </Section>

      <Section number="07" title="Bringing Space to all the Aspiring Girls Around the World" tinted>
        <p className="text-2xl sm:text-3xl font-semibold text-white mb-8 max-w-3xl">
          GlobalGirrlzSAT is not merely a satellite mission; it is a global classroom beyond Earth.
        </p>
        <Prose>
          <p>
            Scientific data collected through the satellite's payloads will be processed and shared
            with the respective payload contributors and the participating girls of Mission
            ShakthiSAT for educational, scientific and research purposes.
          </p>
          <p>
            Through access to real satellite data, the initiative aims to provide young girls with
            practical exposure to space science, encourage scientific curiosity and create
            opportunities for international research and collaboration.
          </p>
          <p>
            The mission strives to make space education more accessible, inclusive and meaningful for
            the next generation.
          </p>
        </Prose>
      </Section>

      <Section number="08" title="A Stepping Stone to the Moon">
        <Prose>
          <p>
            GlobalGirrlzSAT represents an important milestone in the journey towards Mission
            ShakthiSAT, an ambitious global lunar mission bringing together aspiring girls from
            around the world.
          </p>
          <p>
            Through satellite development, international scientific collaboration and hands-on
            learning, GlobalGirrlzSAT lays the foundation for a future where young women are not
            merely spectators of space exploration but active contributors to humanity's journey
            beyond Earth.
          </p>
        </Prose>
        <div className="mt-14 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 text-white">
          {[
            { icon: Globe2, text: 'Earth' },
            { icon: Orbit, text: 'Orbit' },
            { icon: Moon, text: 'The Moon' },
          ].map(({ icon: Icon, text }, i) => (
            <div key={text} className="flex items-center gap-4 sm:gap-6">
              {i > 0 && <span className="hidden sm:block h-px w-12 bg-white/25" aria-hidden="true" />}
              <span className="flex items-center gap-3 text-xl font-semibold">
                <Icon className="w-7 h-7 text-[#2997ff]" aria-hidden="true" /> {text}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-10 text-3xl sm:text-4xl font-semibold text-white">
          From Earth to Orbit. From Orbit to the Moon.
        </p>
        <p className="mt-4 text-lg text-white/60">
          Empowering girls. Connecting nations. Exploring beyond boundaries.
        </p>
      </Section>

      <Section number="09" title="Mission Gallery" tinted>
        <div className="grid sm:grid-cols-2 gap-5">
          {GALLERY.map(({ title, text, icon: Icon, images, wide }) => {
            const image = images[0];
            const coverAspect = wide ? 'aspect-[3/2]' : 'aspect-[4/3]';
            return (
            <div
              key={title}
              className={`overflow-hidden rounded-3xl border border-white/10 bg-black ${wide ? 'sm:col-span-2' : ''}`}
            >
              {image ? (
                <button
                  type="button"
                  onClick={() => setViewer({ images, index: 0, title })}
                  aria-label={`Open ${title} photos`}
                  className={`group relative block w-full ${coverAspect} overflow-hidden bg-black`}
                >
                  {/* Soft blurred copy fills the frame so the full photo is shown uncropped */}
                  <img
                    src={image.src}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-2xl"
                  />
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    className="relative h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                  {images.length > 1 && (
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" /> {images.length} photos
                    </span>
                  )}
                </button>
              ) : (
                <div className={`flex ${coverAspect} items-center justify-center bg-gradient-to-b from-white/[0.06] to-transparent`}>
                  <Icon className="w-10 h-10 text-white/30" aria-hidden="true" />
                </div>
              )}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="mt-1 text-white/55">{text}</p>
                {!image && (
                  <p className="mt-4 inline-flex items-center gap-2 text-sm text-white/40">
                    <ImageIcon className="w-4 h-4" aria-hidden="true" /> Photos coming soon
                  </p>
                )}
              </div>
            </div>
            );
          })}
        </div>
      </Section>

      <AnimatePresence>
        {viewer && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeViewer}
            role="dialog"
            aria-modal="true"
            aria-label={`${viewer.title} photos`}
          >
            <img
              key={viewer.images[viewer.index].src}
              src={viewer.images[viewer.index].src}
              alt={viewer.images[viewer.index].alt}
              className="max-h-[85vh] max-w-full rounded-2xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              type="button"
              onClick={closeViewer}
              aria-label="Close"
              className="absolute top-4 right-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition"
            >
              <X size={22} />
            </button>
            {viewer.images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    stepViewer(-1);
                  }}
                  aria-label="Previous photo"
                  className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 sm:p-3 text-white hover:bg-white/20 transition"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    stepViewer(1);
                  }}
                  aria-label="Next photo"
                  className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 sm:p-3 text-white hover:bg-white/20 transition"
                >
                  <ChevronRight size={24} />
                </button>
              </>
            )}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-white/70 whitespace-nowrap">
              {viewer.title}
              {viewer.images.length > 1 && ` · ${viewer.index + 1} / ${viewer.images.length}`}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default GlobalGirrlzSAT;
