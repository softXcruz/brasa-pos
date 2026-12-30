// Import librariess
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Field, FieldGroup } from "./ui/field"
import { Plus } from "lucide-react"

// Define component
export function AddProductModal() {
  return (
    <Dialog>
        <form>
            <DialogTrigger render=
                {
                    <Button aria-label="Add product" variant="default" className="cursor-pointer">
                        <Plus />
                        Add product
                    </Button>
                } 
            />
            <DialogContent className="sm:max-w-sm">
                <DialogHeader>
                    <DialogTitle>New product</DialogTitle>
                    <DialogDescription>
                        Add a new product to your menu.
                    </DialogDescription>
                </DialogHeader>

                <FieldGroup>
                    <Field>
                        <Label htmlFor="product-name">Name</Label>
                        <Input id="product-name" name="name" placeholder="e.g. Pepperoni" />
                    </Field>

                    <Field>
                        <Label htmlFor="product-price">Price</Label>
                        <div className="relative">
                            <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted-foreground">
                                $
                            </span>
                            <Input
                                id="product-price"
                                name="price"
                                type="number"
                                min="0"
                                step="0.01"
                                placeholder="0.00"
                                className="pl-7"
                            />
                        </div>
                    </Field>

                    <Field>
                        <Label htmlFor="product-image">Image</Label>
                        <Input
                            id="product-image"
                            name="image"
                            type="file"
                            accept="image/*"
                            className="cursor-pointer"
                        />
                    </Field>
                </FieldGroup>

                <DialogFooter>
                    <DialogClose render={<Button variant="outline" className="cursor-pointer">Cancel</Button>} />
                    <Button type="submit" className="cursor-pointer">Add product</Button>
                </DialogFooter>
            </DialogContent>
        </form>
    </Dialog>
  )
}
