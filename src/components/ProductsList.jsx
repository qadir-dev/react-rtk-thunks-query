import {
  useAddProductMutation,
  useFetchProductsQuery,
  useRemoveProductMutation,
} from "../store";

const ProductsList = ({ user }) => {
  const { data, isLoading, error } = useFetchProductsQuery(user);
  const [addProduct, results] = useAddProductMutation();
  const [removeProduct] = useRemoveProductMutation();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <button onClick={() => addProduct(user)}>Add</button>
      {data?.map((product) => {
        return (
          <div key={product.id} className="flex justify-between">
            {product.title}{" "}
            <button onClick={() => removeProduct(product)}>&times;</button>
          </div>
        );
      })}
    </div>
  );
};

export default ProductsList;
