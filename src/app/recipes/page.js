// src/app/recipes/page.js
import PageContainer from "../../components/PageContainer";
import RecipeCard from "../../components/RecipeCard";
import pool from "../../utils/db";

export default async function RecipesPage() {
  // Fetch all recipes
  const { rows: recipes } = await pool.query(
    "SELECT id, name, description FROM recipes ORDER BY id ASC"
  );

  return (
    <PageContainer>
      <h1 className="text-3xl font-bold mb-4">Recipes</h1>
      <div className="grid gap-4 mt-6">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </PageContainer>
  );
}
