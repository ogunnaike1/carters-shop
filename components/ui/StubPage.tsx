import { ButtonLink } from "./Button";

/** Temporary page for a route built in a later phase (HANDOFF §11). Replace when the real page ships. */
export function StubPage({ title, note }: { title: string; note?: string }) {
  return (
    <main id="main" className="container-site section-y min-h-[60vh]">
      <p className="meta-label mb-4 text-muted">Coming soon</p>
      <h1 className="display-l mb-6">{title}</h1>
      <p className="mb-10 max-w-[520px] text-body">{note ?? "This page is part of the next build phase."}</p>
      <ButtonLink href="/" variant="secondary">Back to home</ButtonLink>
    </main>
  );
}
