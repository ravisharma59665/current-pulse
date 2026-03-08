import SectionHeader from "@/components/SectionHeader";
import GKList from "@/components/GKList";
import { gkQuestions } from "@/data/content";

export default function GKQuestionsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 md:px-8 md:py-10">
      <SectionHeader title="GK Questions" subtitle="Practice category-wise general knowledge with answer reveal" />
      <GKList items={gkQuestions} />
    </div>
  );
}
