import PageContainer from "../../components/PageContainer";
import RecipeCard from "../../components/RecipeCard";
import pool from "../../utils/db";


interface Recipe {
id: number;
name: string;
description: string;
}

interface RecipesPageProps {
searchParams?: Promise<{
q?: string;
}>;
}


export default async function RecipesPage({ searchParams } : RecipesPageProps) {
  // Unwrap searchParams promise
  //const params = await searchParams;
  //const q = params?.q || "";

  //const q = searchParams?.q ?? "";
  const params = await searchParams;
  const q = params?.q ?? "";

  // Fetch recipes from Neon (PostgreSQL)
  const { rows: recipes } : { rows: Recipe[] } = await pool.query(
    q
      ? "SELECT id, name, description FROM recipes WHERE name ILIKE $1 ORDER BY id ASC"
      : "SELECT id, name, description FROM recipes ORDER BY id ASC",
    q ? [`%${q}%`] : []
  );

  return (
    <PageContainer>
      <h1 className="text-3xl font-bold mb-4">Recipes</h1>

      {/* Search form */}
      <form method="GET" className="mb-6">
        <input
          type="text"
          name="q"
          defaultValue={q}
          placeholder="Search recipes..."
          className="w-full p-2 border rounded"
        />
        <button
          type="submit"
          className="mt-2 px-4 py-2 bg-blue-600 text-white rounded"
        >
          Search
        </button>
      </form>

      {/* Recipe list */}
      <div className="grid gap-4">
        {recipes.length > 0 ? (
          recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))
        ) : (
          <p>No recipes found for {q}</p>
        )}
      </div>
    </PageContainer>
  );
}
