import Link from "next/link";
import HeroTitle from "./HeroTitle";

export default function NotFoundContent() {
  return (
    <main className="section-spacing flex flex-1 items-center">
      <div className="container">
        <HeroTitle title="Page not found" className="text-secondary" />
        <p className="text-description mt-20">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link href="/" className="mt-40 inline-block text-18 text-primary underline">
          Back to home
        </Link>
      </div>
    </main>
  );
}
