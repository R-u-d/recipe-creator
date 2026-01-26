import Link from "next/link";

export default function NavBar() {
  return (
    <nav className="flex gap-6 border-b p-4">
      <Link href="/" className="font-semibold">
        Home
      </Link>
      <Link href="/recipes" className="font-semibold">
        Recipes
      </Link>
      <Link href="/cookbook" className="font-semibold">
        Cookbook
      </Link>
    </nav>
  );
}
