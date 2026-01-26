import Link from "next/link";

interface Recipe {
  id: number;
  name: string;
  description: string;
  instructions?: string;
}

interface RecipeCardProps {
  recipe: Recipe;
}

export default function RecipeCard({ recipe }:RecipeCardProps) {
  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
      <h2 className="text-lg font-bold">{recipe.name}</h2>
      <p className="mt-2 text-black">{recipe.description}</p>
      <Link
        href={`/recipes/${recipe.id}`}
        className="text-blue-500 hover:underline mt-4 block"
      >
        View Recipe
      </Link>
    </div>
  );
}
