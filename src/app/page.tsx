import { CardGrid } from '@/components/dashboard/card-grid';
import { StatsCards } from '@/components/dashboard/stats-cards';
import { Header } from '@/components/layout/header';

export default function Home() {
  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-8">
        <StatsCards />
        <section className="mt-12">
          <h2 className="font-headline text-4xl font-bold text-primary text-center">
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
