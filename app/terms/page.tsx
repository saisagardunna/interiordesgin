import LegalPage from '@/components/LegalPage'

export default function TermsPage() {
  return (
    <LegalPage title="Terms of" italic="use." other={{ label: 'Privacy policy', href: '/privacy' }}>
      <p>
        This website is provided for information about SAID Architects and Interior Designers. Project images, text and
        brand materials belong to SAID or their respective owners and may not be reproduced without permission.
      </p>
      <p>
        Submitting an enquiry does not create a design or construction agreement. All services are subject to a separate
        written proposal and engagement.
      </p>
    </LegalPage>
  )
}
