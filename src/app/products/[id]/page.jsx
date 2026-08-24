import { supabase } from "../../../../lib/supabase/client";

export default async function ProductPage({ params }) {
  const { id } = await params;

  const { data: product, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !product) {
    return (
      <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
        <h1>Product not found</h1>
      </div>
    );
  }

  return (
    <div className="p-10 font-sans max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row gap-10 items-start">
        <div className="w-full md:w-1/2 max-w-[400px]">
          <img
            src={
              product.image_url ||
              product.imageUrl ||
              product.thumbnail ||
              "https://via.placeholder.com/400"
            }
            alt={product.title || product.name}
            className="w-full h-auto object-contain rounded-lg shadow-sm"
          />
        </div>

        <div className="w-full md:w-1/2">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {product.title || product.name}
          </h1>
          <p className="text-sm text-gray-500 mb-5 tracking-wide uppercase">
            {product.brand || "Generic"}
          </p>


          <div className="text-2xl font-extrabold text-gray-900">
            ${Number(product.price || 0).toFixed(2)}
          </div>
        </div>
      </div>
    </div>
  );
}