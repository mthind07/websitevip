import { Layout } from "@/components/layout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQ() {
  const faqs = [
    {
      question: "How far in advance should I book my tent?",
      answer: "For standard events, we recommend booking 3-6 months in advance. For weddings or large corporate events during peak season (May-October), we advise booking 9-12 months ahead to ensure availability."
    },
    {
      question: "Do you provide setup and takedown?",
      answer: "Yes, professional setup and takedown are included with every rental. Our experienced crew ensures the tent is safely and securely installed before your event, and we efficiently dismantle it afterward."
    },
    {
      question: "What weather conditions can your tents handle?",
      answer: "Our premium tents are engineered to withstand significant weather, including heavy rain and moderate winds up to 60mph. However, for extreme weather events like severe storms or hurricanes, safety protocols may require evacuation or delayed setup."
    },
    {
      question: "Can tents be set up on concrete or asphalt?",
      answer: "Absolutely. While staking into grass or dirt is standard, we use professional concrete weights or water barrels to safely secure tents on hard surfaces without causing damage."
    },
    {
      question: "Do you offer climate control (heating/cooling)?",
      answer: "Yes, we offer both portable heaters and industrial air conditioning units for our enclosed tents, ensuring your guests are comfortable regardless of the outside temperature."
    },
    {
      question: "What size tent do I need for my event?",
      answer: "As a general rule, you need 15-20 square feet per person for a seated dinner, and 8-10 square feet per person for a standing cocktail reception. Our team will help you calculate the exact size needed based on your specific layout, including dance floors and buffet lines."
    },
    {
      question: "Do you provide lighting and flooring?",
      answer: "Yes, we offer a wide range of lighting options from basic perimeter string lights to elegant chandeliers. We also provide various flooring options, including basic turf covers, wooden sub-floors, and premium dance floors."
    },
    {
      question: "Is a permit required to setup a tent?",
      answer: "Permit requirements vary by municipality and tent size. We are familiar with local regulations and will assist you in acquiring any necessary fire or building permits for your specific location."
    }
  ];

  return (
    <Layout>
      <div className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold text-gray-900 uppercase tracking-tight mb-4">FAQ</h1>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to know about renting a premium tent for your next event.
          </p>
        </div>

        <div className="bg-white p-8 md:p-12 shadow-sm border border-gray-200">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b border-gray-200">
                <AccordionTrigger className="text-left text-lg font-bold text-gray-900 hover:text-primary transition-colors py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 text-base leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </Layout>
  );
}
