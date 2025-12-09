import { CardGrid } from '@/components/dashboard/card-grid';
import { StatsCards } from '@/components/dashboard/stats-cards';

export default function Home() {
  return (
    <>
      <main className="container mx-auto px-4 py-8">
        <StatsCards />
        <section className="mt-12">
          <h2 className="font-science-gothic text-4xl font-bold uppercase tracking-widest text-foreground text-center [text-shadow:_0_2px_8px_rgba(0,0,0,0.8)]">
            Available Cards
          </h2>
          <p className="text-muted-foreground mt-2 text-center">
            Freshly stocked. Grab yours before they are gone!
          </p>
          <CardGrid />
        </section>
      </main>
    </>
  );
}
