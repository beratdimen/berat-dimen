import { notFound } from "next/navigation";

// Eşleşmeyen her adres sitenin kendi 404 sayfasını gösterir
export default function UnknownPage() {
  notFound();
}
