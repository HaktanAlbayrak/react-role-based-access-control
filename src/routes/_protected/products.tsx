import { createFileRoute, useNavigate } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";
import { PERMISSIONS } from "../../utils/roles";
import { deleteProduct, getProducts, type Product } from "../../api";
import { useAuth } from "../../context/AuthContext";

export const Route = createFileRoute("/_protected/products")({
  component: () => (
    <ProtectedRoute permissions={[PERMISSIONS.VIEW_PRODUCTS]}>
      <RouteComponent />
    </ProtectedRoute>
  ),
  loader: async () => {
    return await getProducts();
  },
});

function RouteComponent() {
  const products = Route.useLoaderData();
  const { hasPermission } = useAuth();
  const navigate = useNavigate();
  console.log("Products data:", products);

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (!hasPermission(PERMISSIONS.DELETE_PRODUCT)) {
      navigate({ to: "/unauthorized" });
      return;
    }

    if (window.confirm("Are you sure want to delete this product?")) {
      await deleteProduct(id);
      products?.filter((product: Product) => product.id !== id);
    }
  };
  return (
    <div className="p-10">
      <h2 className="text-4xl font-bold mb-2">Products</h2>
      <p className="text-gray-800">Here is the product list</p>
      <ul>
        {products?.map((product: Product) => (
          <li
            key={product.id}
            className="text-gray-600 border border-gray-300 p-2 md:w-1/3"
          >
            {product.name} - ${product.price.toFixed(2)}
            {hasPermission(PERMISSIONS.EDIT_PRODUCT) && (
              <button
                type="button"
                onClick={() => alert(`Edit: ${product.name}`)}
                className="bg-blue-500 rounded-full px-5 py-1.5 text-white mr-3 ml-3"
              >
                Edit
              </button>
            )}
            <button
              type="button"
              onClick={(e) => handleDelete(product.id, e)}
              className="bg-red-800 rounded-full px-5 py-1.5 text-white"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
