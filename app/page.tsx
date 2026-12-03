import Image from 'next/image'
import { BookOpen, Headphones, Highlighter, Shield, Sunrise, Flame, CalendarCheck, Bell } from 'lucide-react'
import { site } from '@/lib/site'

const features = [
  {
    icon: Sunrise,
    title: 'A word for today',
    desc: 'Each day opens with a scripture and a declaration built on it. Hagah reads it aloud so you can say it with your own mouth, five times over.',
  },
  {
    icon: BookOpen,
    title: 'The whole KJV, offline',
    desc: 'All 66 books and 31,102 verses on your phone, with full-text search. No signal needed, in church, on the bus or at 3 a.m.',
  },
  {
    icon: Shield,
    title: 'Strong’s word study',
    desc: 'Tap an underlined word to see the Hebrew or Greek behind it, from Strong’s Concordance, and what it really means.',
  },
  {
    icon: Headphones,
    title: 'Listen',
    desc: 'Any chapter read to you verse by verse, with soft worship music built in, so the Word keeps going while your hands are busy.',
  },
  {
    icon: Highlighter,
    title: 'Highlights, notes and pins',
    desc: 'Tap a verse to highlight it in gold, rose, sky or lilac, write a note, or pin it. Find them all again in Pins.',
  },
  {
    icon: CalendarCheck,
    title: 'Reading plans',
    desc: 'Psalms in 30 days, the Gospels, Paul’s letters, the New Testament in 90 days or the whole Bible in a year. Go at your own pace.',
  },
  {
    icon: Flame,
    title: 'The War Room',
    desc: 'A page for every battle you are fighting, with the scriptures to stand on, a declaration to speak and a prayer to pray.',
  },
  {
    icon: Bell,
    title: 'Reminders, widget, streaks',
    desc: 'Morning, afternoon and night reminders carry the day’s verse, a Verse of the Day widget sits on your home screen, and a streak keeps you coming back.',
  },
]

const screens = [
  {
    src: '/screens/bible-light.jpg',
    dark: '/screens/bible-dark.jpg',
    alt: 'Psalm 23 in the Bible reader, with verse 1 highlighted gold and verse 4 highlighted rose with a note',
    title: 'Read and mark',
    desc: 'Highlight in four colours and keep notes right under the verse.',
  },
  {
    src: '/screens/plans-light.jpg',
    dark: '/screens/plans-dark.jpg',
    alt: 'Reading Plans screen showing Psalms in 30 Days, day 4, with Psalms 16 to 20 to read today',
    title: 'Follow a plan',
    desc: 'Today’s chapters, ticked off as you read them.',
  },
  {
    src: '/screens/pins-light.jpg',
    alt: 'Pins screen listing saved verses from Psalm 23 with a note',
    title: 'Keep what speaks',
    desc: 'Every highlight, note and pin in one place.',
  },
  {
    src: '/screens/war-light.jpg',
    alt: 'The War Room: a grid of battles such as fear, lust and depression, each with its scriptures',
    title: 'Fight with the Word',
    desc: 'Scriptures, declarations and prayers for each battle.',
  },
  {
    src: '/screens/streak.jpg',
    alt: 'Daily streak card with a week of days and a Continue button',
    title: 'Come back daily',
    desc: 'A gentle streak, shown once a day when you open the app.',
  },
]

function GooglePlayButton({ className = '' }: { className?: string }) {
  return (
    <a
      href={site.playUrl}
      className={`inline-flex items-center gap-3 rounded-full bg-accent px-7 py-3.5 font-semibold text-on-accent transition hover:opacity-90 ${className}`}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-current">
        <path d="M3.6 1.8a1.5 1.5 0 0 0-.6 1.2v18a1.5 1.5 0 0 0 .6 1.2l10-10.2zm11.4 9 2.8-2.8L5.2 1.1zm0 2.4L5.2 22.9l12.6-6.9zm4-3.3-2.9 2.1 2.9 2.1 2.2-1.2a1 1 0 0 0 0-1.8z" />
      </svg>
      Get it on Google Play
    </a>
  )
}

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-14 px-4 pb-20 pt-16 md:grid-cols-[1.15fr_0.85fr] md:px-6 md:pt-24">
        <div className="text-center md:text-left">
          <p lang="he" dir="rtl" className="font-hebrew text-6xl leading-none text-gold md:text-7xl">
            הגה
          </p>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.35em] text-muted">
            to meditate · to murmur · to declare
          </p>
          <h1 className="mt-6 font-serif text-5xl font-semibold leading-[1.05] text-balance md:text-7xl">
            Keep the Word in your mouth, <span className="italic text-gold">day and night.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted md:mx-0">
            Hagah is a Bible meditation app. Read the Word, hear it, study it in the original
            languages, and speak it over your life, every single day.
          </p>
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row md:justify-start">
            <GooglePlayButton />
          </div>
          <p className="mt-4 text-xs text-muted">Free · Works offline · No account, no ads</p>
        </div>

        <div className="relative mx-auto w-full max-w-[290px]">
          <div aria-hidden="true" className="absolute -inset-10 rounded-full bg-gold/15 blur-3xl" />
          <picture>
            <source srcSet="/screens/home-dark.jpg" media="(prefers-color-scheme: dark)" />
            <Image
              src="/screens/home-light.jpg"
              alt="Hagah's Home screen: today's verse, Psalm 139:10, with a declaration to speak aloud"
              width={599}
              height={1304}
              priority
              className="relative rounded-[2.5rem] border border-line shadow-2xl"
            />
          </picture>
        </div>
      </section>

      {/* Word */}
      <section id="word" className="scroll-mt-24 border-y border-line bg-surface">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center md:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">Why “Hagah”?</p>
          <blockquote className="mt-6 font-serif text-2xl italic leading-relaxed text-pretty md:text-3xl">
            “This book of the law shall not depart out of thy mouth; but thou shalt{' '}
            <strong className="font-semibold not-italic text-gold">meditate</strong> therein day and night,
            that thou mayest observe to do according to all that is written therein: for then thou shalt
            make thy way prosperous, and then thou shalt have good success.”
          </blockquote>
          <p className="mt-4 text-sm font-medium tracking-wide text-muted">Joshua 1:8, KJV</p>
          <p className="mx-auto mt-10 max-w-2xl leading-relaxed text-muted">
            The Hebrew word for “meditate” in that verse is <em className="text-ink">hagah</em> (Strong’s
            H1897): to mutter, to murmur, to speak under your breath. Biblical meditation is not emptying
            your mind. It is filling your mouth with what God said, again and again, until it settles in
            your heart. That is what this app is for.
          </p>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 md:px-6">
        <div className="max-w-2xl">
          <h2 className="font-serif text-4xl font-semibold md:text-5xl">Everything you need to dwell in the Word</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Quiet, focused, and built to bring you back to Scripture every day.
          </p>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <article key={f.title} className="bg-bg p-7">
              <f.icon className="size-6 text-gold" aria-hidden="true" strokeWidth={1.75} />
              <h3 className="mt-5 font-serif text-2xl font-semibold">{f.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{f.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Screens */}
      <section id="screens" className="scroll-mt-24 border-y border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-24 md:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">Inside the app</p>
            <h2 className="mt-4 font-serif text-4xl font-semibold md:text-5xl">Quiet pages, made for reading</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              White and gold by day, black and gold by night. Nothing to get in the way of the Word.
            </p>
          </div>
          <ul className="-mx-4 mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-6 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 lg:grid-cols-5">
            {screens.map((s) => (
              <li key={s.src} className="w-[62vw] max-w-[260px] shrink-0 snap-center md:w-auto md:max-w-none">
                <picture>
                  {s.dark && <source srcSet={s.dark} media="(prefers-color-scheme: dark)" />}
                  <Image
                    src={s.src}
                    alt={s.alt}
                    width={599}
                    height={1304}
                    sizes="(min-width: 1024px) 220px, (min-width: 768px) 30vw, 62vw"
                    className="w-full rounded-[1.75rem] border border-line shadow-xl"
                  />
                </picture>
                <h3 className="mt-5 font-serif text-xl font-semibold">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{s.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Promise */}
      <section className="mx-auto max-w-6xl px-4 py-24 md:px-6">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ['Free', 'No subscription, no paywall, no premium tier.'],
            ['Private', 'No account and no tracking. Your notes and highlights never leave your phone.'],
            ['Offline', 'The Bible, the word study and the music are all inside the app.'],
          ].map(([t, d]) => (
            <div key={t} className="rounded-3xl bg-surface p-8">
              <p className="font-serif text-3xl font-semibold text-gold">{t}</p>
              <p className="mt-2 leading-relaxed text-muted">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-24 md:px-6">
        <div className="rounded-[2.5rem] bg-accent px-6 py-16 text-center text-on-accent">
          <Image src="/hagah-icon.png" alt="" width={72} height={72} className="mx-auto rounded-2xl" />
          <h2 className="mt-6 font-serif text-4xl font-semibold text-balance md:text-5xl">
            Start meditating today
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg opacity-75">
            One verse. One declaration. Every day. Watch what the Word does in you.
          </p>
          <a
            href={site.playUrl}
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-on-accent px-7 py-3.5 font-semibold text-accent transition hover:opacity-90"
          >
            Get it on Google Play
          </a>
        </div>
      </section>
    </main>
  )
}
