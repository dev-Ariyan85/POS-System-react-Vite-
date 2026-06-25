import AllProducts from "../pages/products/AllProducts"
import Categories from "../pages/products/Categories"
import Brands from "../pages/products/Brands"
import Barcodes from "../pages/products/Barcodes"

export default function Products({ activeSub, onNavigate }) {
  const currentTab = activeSub || "all-products"

  return (
    <div>
      <div className="flex gap-1 mb-6 bg-white dark:bg-slate-800 rounded-lg p-1 border border-slate-200 dark:border-slate-700 shadow-sm w-fit flex-wrap">
        {[
          { id: "all-products", label: "Products" },
          { id: "categories", label: "Categories" },
          { id: "brands", label: "Brands" },
          { id: "barcodes", label: "Barcode" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => onNavigate?.("products", tab.id)}
            className={`px-4 py-2 text-sm rounded-md font-medium transition-colors ${
              currentTab === tab.id
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {currentTab === "all-products" && <AllProducts />}
      {currentTab === "categories" && <Categories />}
      {currentTab === "brands" && <Brands />}
      {currentTab === "barcodes" && <Barcodes />}
    </div>
  )
}
