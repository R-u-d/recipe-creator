import PageContainer from "../../components/PageContainer";
import SearchBar from "../../components/SearchBar";
import RecipeCard from "../../components/RecipeCard";

const mockRecipes = [
  {
    id: 1,
    name: "Spaghetti Bolognese",
    description: "Classic Italian pasta dish",
  },
  {
    id: 2,
    name: "Chicken Tacos",
    description: "Quick and flavorful tacos",
  },
];

export default function RecipesPage() {
  return (
    <PageContainer>
      <h1 className="text-2xl font-bold">Recipes</h1>
      <SearchBar />

      <div className="mt-8 grid gap-4">
        {mockRecipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </PageContainer>
  );
}
