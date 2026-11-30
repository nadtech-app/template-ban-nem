import { pages } from "@/lib/data";
import PageHero from "@/components/sites/buffdream/PageHero";
import NewsCard from "@/components/sites/buffdream/NewsCard";

export const dynamicParams = false;
export const generateStaticParams = () => [{ slug: "buffdream-88r" }];
export const metadata = { title: "BuffDream" };

export default function Author() {
  const a = pages["author/buffdream-88r.html"];
  return (
    <>
      <PageHero title={a.title} crumbs={a.crumbs} />
      <section className="inner-x grid gap-6 py-10 md:grid-cols-2 xl:grid-cols-3">
        {a.posts.map((n) => <NewsCard key={n.href} n={n} />)}
      </section>
    </>
  );
}
