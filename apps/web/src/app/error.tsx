"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="flex min-h-[50vh] flex-col items-center justify-center py-section-gap text-center">
      <h1 className="font-display text-headline-md text-on-surface">
        Something went wrong
      </h1>
      <p className="mt-stack-md font-sans text-body-md text-on-surface-variant">
        We hit a snag brewing your experience. Please try again.
      </p>
      <Button className="mt-stack-lg" onClick={reset}>
        Try again
      </Button>
    </Container>
  );
}
