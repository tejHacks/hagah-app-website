import type { Metadata } from 'next'
import Link from 'next/link'
import { ProsePage } from '@/components/prose-page'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'What Hagah stores, what it never collects, and how to delete your data.',
  alternates: { canonical: '/privacy' },
}

const contact = site.contactEmail ? (
  <>email <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a></>
) : (
  <>use the developer contact on the <a href={site.playUrl}>Google Play listing</a></>
)

export default function PrivacyPage() {
  return (
    <ProsePage
      eyebrow="Privacy Policy"
      title="What you meditate on is between you and God"
      intro={<p className="text-sm">Last updated: 3 December 2026</p>}
      sections={[
        {
          title: 'The short version',
          body: [
            'Hagah does not collect any personal data. There is no account, no sign-in, no ads, no analytics and no crash reporting. Everything you do in the app stays on your phone.',
          ],
        },
        {
          title: 'What is stored on your device',
          body: [
            <ul key="l">
              <li>Your daily streak</li>
              <li>Verse highlights, notes and pins</li>
              <li>Your reading plan and which chapters you have ticked off</li>
              <li>Where you stopped reading, and your reading settings such as text size</li>
              <li>The name you enter in the War Room, if you enter one</li>
              <li>Your reminder times, theme choice and whether you have finished the welcome screens</li>
            </ul>,
            'This lives in the app’s private storage. It is not uploaded, synced or backed up to any Hagah server, because there is none, and we cannot see it.',
          ],
        },
        {
          title: 'The Bible and the music',
          body: [
            'The King James Bible, the Strong’s Concordance dictionaries and the worship tracks are packaged inside the app. Hagah does not download them or report what you read or play.',
          ],
        },
        {
          title: 'Reading aloud',
          body: [
            'When Hagah reads Scripture or a declaration aloud, it uses your phone’s built-in text-to-speech voice. The text is spoken by your device’s speech service (from Google, Samsung or Apple, depending on your phone) under that provider’s own terms. Hagah itself does not send the text anywhere.',
          ],
        },
        {
          title: 'Notifications',
          body: [
            'If you turn on reminders, Hagah schedules them on your phone. They are not sent from a server, and you can switch them off in the app or in your phone’s settings at any time. Each reminder shows that day’s verse, which is taken from inside the app.',
          ],
        },
        {
          title: 'Home-screen widget',
          body: [
            'If you add the Verse of the Day widget, Hagah gives it the day’s verse from inside the app. The widget shows only that verse and its reference, and it sends nothing anywhere.',
          ],
        },
        {
          title: 'Permissions',
          body: [
            'Hagah asks only for notifications, and on Android it uses a media playback service so worship music can keep playing when the screen is off. It never asks for your microphone, camera, contacts, location, photos or files.',
          ],
        },
        {
          title: 'Sharing and links',
          body: [
            'When you copy a verse or share a verse card, Hagah hands it to your clipboard or to the app you choose, which then handles it under its own policy. Links in Hagah, for example to Google Play or a donation page, open those services, which have their own privacy policies.',
          ],
        },
        {
          title: 'Deleting your data',
          body: [
            'Remove a highlight, note or pin from the verse itself or from Pins. To erase everything, clear Hagah’s storage in your phone’s settings, or uninstall the app. Since nothing is stored anywhere else, that deletes it completely.',
          ],
        },
        {
          title: 'Children',
          body: [
            'Hagah is suitable for all ages and does not collect personal information from anyone, including children.',
          ],
        },
        {
          title: 'Changes to this policy',
          body: [
            'If Hagah ever starts handling data differently, this page and its date will be updated before that version is released.',
          ],
        },
        {
          title: 'Contact',
          body: [
            <p key="c">
              Hagah is made by {site.developer}. For any privacy question, {contact}. See also the{' '}
              <Link href="/support">Support page</Link>.
            </p>,
          ],
        },
      ]}
    />
  )
}
