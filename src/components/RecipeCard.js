import Link from "next/link";

export default function RecipeCard({ recipe }) {
  return (
    <div className="border rounded-lg p-4 bg-white shadow-sm">
      <h2 className="text-xl font-semibold">
        {recipe.name}
      </h2>
      <p className="mt-2 text-gray-600">
        {recipe.description}
      </p>
      <Link
        href={`/recipes/${recipe.id}`}
        className="inline-block mt-4 text-blue-600 hover:underline"
      >
        View Recipe
      </Link>
    </div>
  );
}
