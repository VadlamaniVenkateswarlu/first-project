import { useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Mail, MessageCircle } from "lucide-react";

const QuestionSection = () => {
  const [activeItem, setActiveItem] = useState<string | undefined>(undefined);

  const faqs = [
    {
      question: "How do I make Chrome my default web browser?",
      answer: "To make Chrome your default browser, go to Settings > Default browser and select Chrome. You can also set it as default when you first open Chrome."
    },
    {
      question: "How can I customise Chrome?",
      answer: "You can customize Chrome by changing themes, rearranging the toolbar, adding extensions, and adjusting settings in the Chrome menu."
    },
    {
      question: "What are Chrome's safety settings?",
      answer: "Chrome's safety settings include Safe Browsing protection, password manager, and privacy controls that help keep you secure online."
    },
    {
      question: "What is Chrome's password manager?",
      answer: "Chrome's password manager securely stores your passwords and can automatically fill them in when you visit websites."
    },
    {
      question: "How do I add a browser extension to Chrome?",
      answer: "To add an extension, visit the Chrome Web Store, find the extension you want, and click 'Add to Chrome' to install it."
    },
    {
      question: "How do I update Chrome?",
      answer: "Chrome usually updates automatically, but you can manually update by going to the Chrome menu > Help > About Google Chrome."
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl font-bold">Frequently asked questions</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about Chrome, features, and services.
          </p>
        </div>

        <div className="max-w-3xl mx-auto mb-16">
          <Accordion type="single" collapsible value={activeItem} onValueChange={setActiveItem}>
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-blue-600 hover:text-blue-700">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold">Still have questions?</h3>
            <p className="text-muted-foreground">
              Our support team is here to help you get the most out of Chrome.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="outline" className="group">
              <Mail className="mr-2 h-4 w-4" />
              Contact Support
            </Button>
            <Button size="lg" className="group">
              <MessageCircle className="mr-2 h-4 w-4" />
              Live Chat
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuestionSection;
