import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="nf">
      <h1 className="nf-n">404</h1>
      <p className="nf-t">Game over</p>
      <Link href="/" className="btn btn-primary">Back to start</Link>
    </section>
  );
}
