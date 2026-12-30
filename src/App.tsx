// Import libraries
import { SearchIcon, ShoppingBagIcon } from "lucide-react";
import { useState } from "react";
import CategoryNav from "./components/CategoryNav";
import OrderPanel from "./components/OrderPanel";
import Product from "./components/Product";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import EmptyProducts from "./components/EmptyProducts";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "./components/ui/sheet";
import { products } from "./data/products";
import useOrder from "./hook/useOrder";
import { AddProductModal } from "./components/AddProductModal";
import { AddTableModal } from "./components/AddTableModal";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  // State to handle the search
  const [search, setSearch] = useState("");
  const query = search.trim().toLocaleLowerCase();

  // State to handle select the category
  const [category, setCategory] = useState("all");
  const filteredProducts = products.filter(
    (product) =>
      (category === "all" || product.category === category) &&
      product.name.toLocaleLowerCase().includes(query),
  );

  // Destructuring to use the function from the hook
  const {
    order,
    addProduct,
    removeProduct,
    increaseQuantity,
    decreaseQuantity,
    createOrder,
  } = useOrder();

  return (
    <main className="flex h-svh gap-4 p-3 lg:p-4">
      <section className="flex min-w-0 flex-1 flex-col gap-3 lg:gap-4">
        <header className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <img src="./logo-delivery-food.png" alt="logo" className="w-10 h-10 dark:invert" />
            <h1 className="shrink-0 text-xl font-bold sm:text-3xl">Brasa POS</h1>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap sm:items-center gap-2 max-sm:w-full">
            <div className="flex flex-row items-center justify-between gap-2">
              <ThemeToggle />
              <div className="flex items-center gap-2">
                <AddProductModal />
                <AddTableModal />
              </div>
            </div>
            <div className="relative min-w-0 flex-1 sm:w-64 sm:flex-none">
              <SearchIcon className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                aria-label="Search menu"
                placeholder="Search menu..."
                className="pl-8"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </header>

        <CategoryNav selected={category} onSelect={setCategory} />

        <div className="grid min-h-0 flex-1 auto-rows-max grid-cols-2 gap-3 overflow-y-auto p-1 scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
          {filteredProducts.length === 0 ? (
            <EmptyProducts
              search={search}
              onClear={() => {
                setSearch("");
                setCategory("all");
              }}
            />
          ) : (
            filteredProducts.map((product) => (
              <Product
                key={product.id}
                product={product}
                addProduct={addProduct}
              />
            ))
          )}
        </div>

        <Sheet>
          <SheetTrigger render={<Button size="lg" className="lg:hidden" />}>
            <ShoppingBagIcon />
            View order
          </SheetTrigger>
          <SheetContent
            side="right"
            className="p-3 pt-12 data-[side=right]:w-full data-[side=right]:sm:max-w-sm"
          >
            <SheetTitle className="sr-only">Current order</SheetTitle>
            <div className="min-h-0 flex-1">
              <OrderPanel
                order={order}
                removeProduct={removeProduct}
                increaseQuantity={increaseQuantity}
                decreaseQuantity={decreaseQuantity}
                createOrder={createOrder}
              />
            </div>
          </SheetContent>
        </Sheet>
      </section>

      <aside className="hidden w-80 shrink-0 lg:block xl:w-100">
        <OrderPanel
          order={order}
          removeProduct={removeProduct}
          increaseQuantity={increaseQuantity}
          decreaseQuantity={decreaseQuantity}
          createOrder={createOrder}
        />
      </aside>
    </main>
  );
}

export default App;
