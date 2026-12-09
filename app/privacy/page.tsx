import Link from 'next/link'
import LegalPage from '@/components/LegalPage'

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy" italic="policy." other={{ label: 'Terms of use', href: '/terms' }}>
      <p>
        SAID respects your privacy. Information submitted through this website is used only to respond to enquiries,
        understand project requirements and improve our services. We do not sell personal information.
      </p>
      <p>
        For questions about your information, email{' '}
        <a href="mailto:satwikaarchitects@gmail.com">satwikaarchitects@gmail.com</a> or{' '}
        <Link href="/contact">contact the studio</Link>.
      </p>
    </LegalPage>
  )
}
