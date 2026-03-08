import SectionHeader from "@/components/SectionHeader";
import QuizWidget from "@/components/QuizWidget";
import { quizQuestions } from "@/data/content";

export default function QuizPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 md:px-8 md:py-10">
      <SectionHeader title="Interactive Quiz" subtitle="Daily, weekly, current affairs, and GK quiz categories" />
      <QuizWidget questions={quizQuestions} />
    </div>
  );
}
