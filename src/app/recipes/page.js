import PageContainer from "../../components/PageContainer";
import SearchBar from "../../components/SearchBar";
import RecipeCard from "../../components/RecipeCard";
import pool from "../../utils/db";

export default async function RecipesPage() {
  const { rows: recipes } = await pool.query(
    "SELECT id, name, description FROM recipes"
  );

  return (
    <PageContainer>
      <h1 className="text-2xl font-bold">Recipes</h1>
      <SearchBar />

      <div className="mt-8 grid gap-4">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </PageContainer>
  );
}
