import PageContainer from "../../../components/PageContainer";
import pool from "../../../utils/db";
import { notFound } from "next/navigation";

export default async function RecipeDetailPage({ params }) {
  const { id } = params;

  const { rows } = await pool.query(
    "SELECT * FROM recipes WHERE id = $1",
    [id]
  );

  if (rows.length === 0) {
    notFound();
  }

  const recipe = rows[0];

  return (
    <PageContainer>
      <h1 className="text-2xl font-bold">{recipe.name}</h1>
      <p className="mt-4 text-gray-600">{recipe.description}</p>
      <p className="mt-6">{recipe.instructions}</p>
    </PageContainer>
  );
}
