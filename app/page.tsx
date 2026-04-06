import { Navbar } from "@/components/navbar"
import { HeroSearch } from "@/components/hero-search"
import { DeveloperOverview } from "@/components/developer-overview"
import { LifeBlockchain } from "@/components/life-blockchain"
import { TransactionsTable } from "@/components/transactions-table"
import { ContractsTable } from "@/components/contracts-table"
import { TokensTable } from "@/components/tokens-table"
import { BlocksTable } from "@/components/blocks-table"
import { AnalyticsSection } from "@/components/analytics-section"
import { HackathonsTable } from "@/components/hackathons-table"
import { EasterEggs } from "@/components/easter-eggs"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSearch />
      <LifeBlockchain />
      <DeveloperOverview />
      <TransactionsTable />
      <ContractsTable />
      <TokensTable />
      <BlocksTable />
      <AnalyticsSection />
      <HackathonsTable />
      <EasterEggs />
      <Footer />
    </div>
  )
}
