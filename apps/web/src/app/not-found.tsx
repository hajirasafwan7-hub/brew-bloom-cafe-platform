import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[50vh] flex-col items-center justify-center py-section-gap text-center">
      <h1 className="font-display text-display-lg font-bold text-on-surface">
        404
      </h1>
      <p className="mt-stack-md font-sans text-body-lg text-on-surface-variant">
        This page hasn&apos;t bloomed yet.
      </p>
      <Link href="/" className="mt-stack-lg">
        <Button>Return Home</Button>
      </Link>
    </Container>
  );
}
