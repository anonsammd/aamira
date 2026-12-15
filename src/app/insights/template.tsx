import { PageTransition } from "@/components/motion/PageTransition";

export default function InsightsTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PageTransition>{children}</PageTransition>;
}
