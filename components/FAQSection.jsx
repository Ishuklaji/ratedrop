import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    question: "How often are prices checked?",
    answer:
      "Once a day, via a scheduled job that re-scrapes every tracked product.",
  },
  {
    question: "Which sites are supported?",
    answer:
      "Any product page our scraper can read — Amazon, Zara, Walmart, and most other e-commerce sites.",
  },
  {
    question: "Why didn't I get an alert when I added a product?",
    answer:
      "Alerts only fire on a price drop detected during a scheduled check, not on initial add. The first scrape just records the starting price.",
  },
  {
    question: "Can I track the same product twice?",
    answer:
      "No — tracking is unique per account and URL. Re-adding the same URL updates the existing entry instead of duplicating it.",
  },
  {
    question: "How do I stop tracking something?",
    answer:
      "Click \"Remove\" on the product card. This deletes it and its price history.",
  },
];

export default function FAQSection() {
  return (
    <section className="max-w-3xl mx-auto px-4 pb-20">
      <h3 className="text-2xl font-bold text-gray-900 text-center mb-6 dark:text-gray-50">
        Frequently Asked Questions
      </h3>

      <div className="space-y-3">
        {FAQS.map(({ question, answer }) => (
          <details
            key={question}
            className="group bg-white rounded-xl border border-gray-200 px-5 py-4 open:pb-4 dark:bg-gray-900 dark:border-gray-800"
          >
            <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-medium text-gray-900 dark:text-gray-50">
              {question}
              <ChevronDown className="w-4 h-4 shrink-0 text-gray-500 transition-transform group-open:rotate-180 dark:text-gray-400" />
            </summary>
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
