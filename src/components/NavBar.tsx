import Link from "next/link";

export default function NavBar() {
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-4xl mx-auto flex gap-6 p-4">
        <Link href="/" className="font-bold text-lg">
          Recipe Creator
        </Link>
        <Link href="/recipes" className="text-gray-700 hover:text-black">
          Recipes
        </Link>
        <Link href="/cookbook" className="text-gray-700 hover:text-black">
          Cookbook
        </Link>
      </div>
    </nav>
  );
}
