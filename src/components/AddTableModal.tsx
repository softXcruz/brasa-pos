// Import libraries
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
import { Utensils } from "lucide-react"

// Define component
export function AddTableModal() {
    return (
        <Dialog>
            <DialogTrigger
                render={
                <Button variant="secondary" className="cursor-pointer">
                    <Utensils />
                    Add table
                </Button>
                }
            />
            <DialogContent className="sm:max-w-sm">
                <form className="grid gap-4" onSubmit={e => e.preventDefault()}>
                    <DialogHeader>
                        <DialogTitle>New table</DialogTitle>
                        <DialogDescription>
                        Add a new table to your restaurant.
                        </DialogDescription>
                    </DialogHeader>

                    <FieldGroup>
                        <Field>
                            <Label htmlFor="table-number">Table number</Label>
                            <Input id="table-number" name="number" type="number" min="1" step="1" placeholder="e.g. 5" required />
                        </Field>

                        <Field>
                            <Label htmlFor="table-capacity">Capacity</Label>
                            <Input id="table-capacity" name="capacity" type="number" min="1" step="1" placeholder="e.g. 4" required />
                        </Field>
                    </FieldGroup>

                    <DialogFooter>
                        <DialogClose render={<Button type="button" variant="outline" className="cursor-pointer">Cancel</Button>} />
                        <Button type="submit" className="cursor-pointer">Add table</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}