import { PageTransition } from "@/components/motion/PageTransition";

export default function ProjectsTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PageTransition>{children}</PageTransition>;
}
