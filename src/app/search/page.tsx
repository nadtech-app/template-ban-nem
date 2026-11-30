import { Suspense } from "react";
import PageHero from "@/components/sites/buffdream/PageHero";
import SearchResults from "@/components/sites/buffdream/SearchResults";

export const metadata = { title: "Tìm kiếm" };

export default function Search() {
  return (
    <>
      <PageHero title="Tìm kiếm" crumbs={[{ label: "Trang chủ", href: "/" }, { label: "Tìm kiếm", href: "/search" }]} />
      <section className="inner-x py-10">
        <Suspense>
          <SearchResults />
        </Suspense>
      </section>
    </>
  );
}
