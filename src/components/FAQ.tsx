
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

const FAQItem = ({ question, answer, isOpen, onClick }: FAQItemProps) => {
  return (
    <div className="border-b border-border last:border-b-0">
      <button
        className="w-full flex justify-between items-center py-4 text-left font-medium text-foreground hover:text-accent-foreground transition-colors"
        onClick={onClick}
        aria-expanded={isOpen}
      >
        <span>{question}</span>
        <ChevronDown 
          className={`h-5 w-5 text-accent-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`} 
        />
      </button>
      <div 
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100 pb-4' : 'max-h-0 opacity-0'
        }`}
      >
        <p className="text-muted-foreground">{answer}</p>
      </div>
    </div>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqItems = [
    {
      question: "How do I download a YouTube thumbnail?",
      answer: "Simply paste the YouTube video URL into our download form and click 'Get Thumbnail'. Once the thumbnail is fetched, click the download button to save it to your device."
    },
    {
      question: "Is this service completely free?",
      answer: "Yes, our YouTube thumbnail downloader is 100% free to use with no hidden costs or subscriptions required."
    },
    {
      question: "What is the quality of downloaded thumbnails?",
      answer: "We provide the highest quality thumbnail available for each video, typically in HD resolution (1280×720 pixels) or maximum resolution (1920×1080 pixels) when available."
    },
    {
      question: "Do I need to create an account to use this service?",
      answer: "No, our service doesn't require any registration or account creation. Simply paste the YouTube URL and download your thumbnail."
    },
    {
      question: "Is it legal to download YouTube thumbnails?",
      answer: "Downloading thumbnails for personal use is generally acceptable. However, please respect copyright and don't use downloaded thumbnails for commercial purposes without proper permission."
    },
    {
      question: "Can I download thumbnails from age-restricted videos?",
      answer: "Yes, our service can fetch thumbnails from age-restricted videos as thumbnail images aren't subject to the same restrictions as video content."
    }
  ];

  return (
    <section className="py-20 md:py-28" id="faq">
      <div className="section-container">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-5">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to know about our YouTube thumbnail downloader
            </p>
          </div>

          <div className="glass rounded-2xl p-6 md:p-8">
            {faqItems.map((item, index) => (
              <FAQItem
                key={index}
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === index}
                onClick={() => toggleItem(index)}
              />
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-muted-foreground mb-4">
              Still have questions? Get in touch with our support team.
            </p>
            <a href="/contact" className="button-secondary inline-block">
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
