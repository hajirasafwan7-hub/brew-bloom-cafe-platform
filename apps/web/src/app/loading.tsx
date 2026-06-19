import { Container } from "@/components/layout/Container";

export default function Loading() {
  return (
    <Container className="flex min-h-[40vh] items-center justify-center py-section-gap">
      <p
        role="status"
        aria-live="polite"
        className="font-sans text-body-md text-on-surface-variant"
      >
        Brewing your experience...
      </p>
    </Container>
  );
}
