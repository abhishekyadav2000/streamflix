"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    id: "1",
    question: "What is StreamFlix?",
    answer:
      "StreamFlix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices. You can watch as much as you want, whenever you want – all for one low monthly price.",
  },
  {
    id: "2",
    question: "How much does StreamFlix cost?",
    answer:
      "Watch StreamFlix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from $6.99 to $22.99 a month. No extra costs, no contracts.",
  },
  {
    id: "3",
    question: "Where can I watch?",
    answer:
      "Watch anywhere, anytime. Sign in with your StreamFlix account to watch instantly on the web at streamflix.com from your personal computer or on any internet-connected device that offers the StreamFlix app, including smart TVs, smartphones, tablets, streaming media players and game consoles.",
  },
  {
    id: "4",
    question: "How do I cancel?",
    answer:
      "StreamFlix is flexible. There are no pesky contracts and no commitments. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime.",
  },
  {
    id: "5",
    question: "What can I watch on StreamFlix?",
    answer:
      "StreamFlix has an extensive library of feature films, documentaries, TV shows, anime, award-winning StreamFlix originals, and more. Watch as much as you want, anytime you want.",
  },
  {
    id: "6",
    question: "Is StreamFlix good for kids?",
    answer:
      "The StreamFlix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and movies in their own space. Kids profiles come with PIN-protected parental controls that let you restrict the maturity rating of content kids can watch and block specific titles you don't want kids to see.",
  },
];

export function FAQAccordion() {
  const shouldReduceMotion = useReducedMotion();
  const [openItems, setOpenItems] = useState<string[]>([]);

  return (
    <section className="w-full max-w-4xl mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-8">
        Frequently Asked Questions
      </h2>
      
      <Accordion.Root
        type="multiple"
        value={openItems}
        onValueChange={setOpenItems}
        className="space-y-2"
      >
        {faqItems.map((item) => (
          <Accordion.Item key={item.id} value={item.id}>
            <Accordion.Header>
              <Accordion.Trigger
                className={cn(
                  "w-full flex items-center justify-between",
                  "bg-[#2d2d2d] hover:bg-[#3d3d3d] transition-colors",
                  "px-6 py-5 text-left"
                )}
              >
                <span className="text-lg md:text-xl text-white">{item.question}</span>
                <motion.div
                  animate={{ rotate: openItems.includes(item.id) ? 45 : 0 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
                >
                  <Plus className="w-6 h-6 text-white flex-shrink-0" />
                </motion.div>
              </Accordion.Trigger>
            </Accordion.Header>
            <AnimatePresence>
              {openItems.includes(item.id) && (
                <Accordion.Content forceMount asChild>
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="bg-[#2d2d2d] border-t border-[#141414] px-6 py-5">
                      <p className="text-lg text-gray-300">{item.answer}</p>
                    </div>
                  </motion.div>
                </Accordion.Content>
              )}
            </AnimatePresence>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </section>
  );
}
