/**
 * Site-wide settings. Override any of these in Vercel → Settings → Environment
 * Variables, then redeploy.
 */
export const site = {
  name: 'Hagah',
  description:
    'Hagah helps you meditate on the Word of God day and night: a daily scripture and declaration read aloud, the full KJV Bible with Strong’s word study, highlights and notes, and a War Room for prayer. Free, offline, no account.',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://hagah-app-website.vercel.app').replace(/\/$/, ''),
  playUrl: 'https://play.google.com/store/apps/details?id=com.olateju.hagahapp',
  /** Shown on the Support and Privacy pages. Leave unset to hide the email line. */
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '',
  developer: 'Olateju Olamide Emmanuel',
  version: '1.2',
}
