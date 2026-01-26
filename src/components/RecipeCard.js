// src/components/RecipeCard.js
import Link from "next/link";

export default function RecipeCard({ recipe }) {
  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
      <h2 className="text-lg font-bold">{recipe.name}</h2>
      <p className="text-gray-600 mt-2">{recipe.description}</p>
      <Link
        href={`/recipes/${recipe.id}`}
        className="text-blue-500 hover:underline mt-4 block"
      >
        View Recipe
      </Link>
    </div>
  );
}
