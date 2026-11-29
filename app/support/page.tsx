import type { Metadata } from 'next'
import Link from 'next/link'
import { ProsePage } from '@/components/prose-page'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Support',
  description: 'Help with Hagah: reminders, reading aloud, highlights and notes, and how to get in touch.',
  alternates: { canonical: '/support' },
}

export default function SupportPage() {
  return (
    <ProsePage
      eyebrow="Support"
      title="How can we help?"
      intro={<p>Quick answers to common questions. Still stuck? Get in touch at the bottom of this page.</p>}
      sections={[
        {
          title: 'My reminders are not showing',
          body: [
            'Check that notifications are allowed for Hagah in your phone’s settings. On many Android phones you should also set Hagah’s battery use to “Unrestricted”, or the system may hold reminders back.',
          ],
        },
        {
          title: 'Reading aloud is silent or sounds wrong',
          body: [
            'Hagah uses your phone’s text-to-speech voice. Turn up the media volume, and make sure a voice is installed: on Android look under Settings, Accessibility, Text-to-speech; on iPhone, Settings, Accessibility, Spoken Content.',
          ],
        },
        {
          title: 'How do Strong’s numbers work?',
          body: [
            'In the Bible reader, underlined words have a Strong’s entry. Tap one to see the original Hebrew or Greek word, how to say it and what it means.',
          ],
        },
        {
          title: 'Are my highlights and notes backed up?',
          body: [
            'They are saved only on your phone, which keeps them private. Uninstalling the app or clearing its storage removes them, so take care when changing phones.',
          ],
        },
        {
          title: 'Do I need internet?',
          body: ['No. The whole Bible, the word study and the music are inside the app.'],
        },
        {
          title: 'Which Bible translation is it?',
          body: [
            'The King James Version (KJV). Strong’s dictionaries are by James Strong (1890), in the public domain; the digital text comes from the Open Scriptures project (CC BY-SA).',
          ],
        },
        {
          title: 'How do I delete my data?',
          body: [
            <p key="d">
              Clear Hagah’s storage in your phone’s settings, or uninstall the app. The{' '}
              <Link href="/privacy#deleting-your-data">Privacy Policy</Link> lists exactly what is stored.
            </p>,
          ],
        },
        {
          title: 'Contact',
          body: [
            site.contactEmail ? (
              <p key="e">
                Email <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a> with your phone model and
                what happened, and we will reply as soon as we can.
              </p>
            ) : (
              <p key="e">
                Use the developer contact on the <a href={site.playUrl}>Google Play listing</a>, or leave a review there.
              </p>
            ),
          ],
        },
      ]}
    />
  )
}
