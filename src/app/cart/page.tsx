import { redirect } from "next/navigation";

/** The cart is a floating widget now; old links open it on the catalogue. */
export default function CartPage() {
  redirect("/?cart=1");
}
