"use client";

import { Collapse, CollapseGroup } from "@/components/ui/Collapse";
import Badge from "../ui/Badge";
import ButtonHoverText from "../ui/buttons/ButtonHoverText";

const faqs = [
  {
    id: "faq1",
    question: "How can this platform help grow my business?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
  },
  {
    id: "faq2",
    question: "Is it easy to integrate with existing tools?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  },
  {
    id: "faq3",
    question: "What kind of support do you offer?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },
  {
    id: "faq4",
    question: "Is my data secure on your platform?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
  },
  {
    id: "faq5",
    question: "Can I scale as my business grows?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores.",
  },
];

export default function CollapseFaq() {
  return (
    <section className="relative">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
        
        {/* Heading */}
        <div className="max-w-2xl mx-auto text-center mb-12" data-animation="fadeInUp" data-delay="0.15">
          <Badge className="mb-5">
            FAQ
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight">
            Frequently asked questions
          </h2>
        </div>

        {/* FAQ Collapse */}
        <div className="max-w-3xl mx-auto" data-animation="fadeInUp" data-delay="0.30">
          <CollapseGroup id="faq-group">
            {faqs.map((item, index) => (
              <Collapse className="border-t py-3 border-zinc-200 dark:border-zinc-800"
                key={item.id}
                id={item.id}
                title={item.question}
                parentId="faq-group"
                defaultOpen={index === 0}
              >
                <div className="text-lg">
                    {item.answer}
                </div>
              </Collapse>
            ))}
          </CollapseGroup>

          <div className="mt-16 lg:mt-24 text-center">
            <p className="text-zinc-700 dark:text-zinc-300 mb-4">
              Didn’t find your answer?
            </p>
            <ButtonHoverText size="small"
              href="#" className="bg-primary text-white hover:bg-primary-deep">
              Contact us
            </ButtonHoverText>
          </div>
        </div>
      </div>
    </section>
  );
}