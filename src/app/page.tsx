import Link from "next/link";
import { ArrowRight, BadgeCheck, Headset, Truck } from "lucide-react";
import { home, postCards } from "@/lib/data";
import Carousel from "@/components/sites/buffdream/Carousel";
import ProductCard from "@/components/sites/buffdream/ProductCard";
import NewsCard from "@/components/sites/buffdream/NewsCard";

const benefitIcons = [Truck, Headset, BadgeCheck];

const Head = ({ title, href }: { title: string; href: string }) => (
  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
    <h2 className="box-title">{title}</h2>
    <Link href={href} className="btn-default">Xem thêm <ArrowRight size={16} /></Link>
  </div>
);

export default function Home() {
  return (
    <>
      <section className="container-x">
        <Carousel slide="w-full" gap={0} autoplay={5000}>
          {home.banners.map((b, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={i} src={b} alt="" className="w-full rounded-[20px]" />
          ))}
        </Carousel>
      </section>

      <section className="inner-x grid gap-6 py-10 lg:grid-cols-3">
        {home.benefits.map((b, i) => {
          const Icon = benefitIcons[i % benefitIcons.length];
          return (
            <div key={b.title} className="flex items-center gap-4">
              <Icon size={44} strokeWidth={1.5} className="shrink-0 text-primary" />
              <div>
                <h4 className="text-[120%] font-semibold text-black">{b.title}</h4>
                <p>{b.desc}</p>
              </div>
            </div>
          );
        })}
      </section>

      {home.productSections.map((s, i) => (
        <section key={s.title} className="container-x pb-10">
          <div className={i % 2 === 0 ? "rounded-[30px] bg-soft py-10" : "py-10"}>
            <div className="inner-x">
              <Head title={s.title} href={s.href} />
              <Carousel slide="w-[calc((100%-20px)/2)] lg:w-[calc((100%-60px)/4)]">
                {s.items.map((p) => <ProductCard key={p.href} p={p} />)}
              </Carousel>
            </div>
          </div>
          {i === 0 && (
            <div className="grid gap-5 pt-10 md:grid-cols-3">
              {home.ads.map((a, j) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={j} src={a.image} alt="" loading="lazy" className="w-full rounded-[20px]" />
              ))}
            </div>
          )}
        </section>
      ))}

      <section className="container-x py-10">
        <div className="rounded-[30px] bg-soft py-10">
          <div className="inner-x">
            <Head title="Tin tức mới" href="/tin-tuc.html" />
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {postCards.slice(0, 3).map((n) => <NewsCard key={n.href} n={n} />)}
            </div>
          </div>
        </div>
      </section>

      <section className="inner-x py-10">
        <h2 className="box-title mb-5">{home.partnersTitle}</h2>
        <Carousel slide="w-[calc((100%-40px)/3)] lg:w-[calc((100%-100px)/6)]">
          {home.partners.map((src, i) => (
            <div key={i} className="grid h-[110px] place-items-center rounded-[20px] border border-line bg-white p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" loading="lazy" className="max-h-full object-contain" />
            </div>
          ))}
        </Carousel>
      </section>
    </>
  );
}
