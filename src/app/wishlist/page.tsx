import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { WishlistView } from "./wishlist-view";

export const metadata: Metadata = { title: "Wishlist", robots: { index: false } };

export default function WishlistPage() {
  return (
    <div className="container-page">
      <PageHeader title="Wishlist" description="Skills you saved for later. Stored on this device." />
      <WishlistView />
    </div>
  );
}
