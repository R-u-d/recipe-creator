import PageContainer from "../../../components/PageContainer";
import pool from "../../../utils/db";
import { notFound } from "next/navigation";

interface Recipe {
id: number;
name: string;
description: string;
instructions: string;
}


interface RecipeDetailPageProps {
params: Promise<{id: string;}>;
}

export default async function RecipeDetailPage({ params } : RecipeDetailPageProps) {
  // Unwrap the params promise
  const { id } = await params;

  // Fetch recipe by id
  const { rows } : { rows: Recipe[] } = await pool.query(
    "SELECT * FROM recipes WHERE id = $1",
    [id]
  );

  if (!rows.length) {
    notFound(); // 404 if not found
  }

  const recipe = rows[0];

  if (!recipe) {
  notFound();
  }

  return (
    <PageContainer>
      <h1 className="text-2xl font-bold">{recipe.name}</h1>
      <p className="mt-4 text-black">{recipe.description}</p>
      <p className="mt-6 whitespace-pre-line text-black">{recipe.instructions}</p>
    </PageContainer>
  );
}
