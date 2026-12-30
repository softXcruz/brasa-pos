// Import libraries
import { SearchXIcon } from "lucide-react";
import { Button } from "./ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "./ui/empty";

// Define props
type EmptyProductsProps = {
  search: string;
  onClear: () => void;
};

// Define component
export default function EmptyProducts({ search, onClear }: EmptyProductsProps) {
  const query = search.trim();

  return (
    <Empty className="col-span-full border border-dashed py-12">
        <EmptyHeader>
            <EmptyMedia variant="icon">
                <SearchXIcon />
            </EmptyMedia>
            <EmptyTitle>No products found</EmptyTitle>
            <EmptyDescription className="wrap-anywhere">
            {query
                ? `We couldn't find any matches for “${query}”. Check the spelling or try another category.`
                : "There are no products in this category yet."}
            </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
            <Button variant="outline" className="cursor-pointer" onClick={onClear}>
                {query ? "Clear filters" : "View all products"}
            </Button>
        </EmptyContent>
    </Empty>
  );
}