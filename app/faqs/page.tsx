import { getFAQs } from '@/lib/cosmic'
import FAQAccordion from '@/components/FAQAccordion'

export const metadata = {
  title: 'FAQs | Dvik Jewels',
  description:
    'Frequently asked questions about dainty rings, materials, care, and customization.',
}

export default async function FAQsPage() {
  const faqs = await getFAQs()

  return (
    <div className="container-narrow py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-semibold text-ink mb-4">
          Frequently Asked Questions
        </h1>
        <p className="text-muted max-w-2xl mx-auto">
          Everything you need to know about our dainty lab-grown diamond rings.
        </p>
      </div>
      <FAQAccordion faqs={faqs} />
    </div>
  )
}