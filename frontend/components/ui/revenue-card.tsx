import {
  ArrowUpRight,
  CalendarDays,
  CircleDollarSign,
  FileText,
  ShieldAlert,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Revenue } from "@/lib/schemas/agent";
import { formatCurrency, formatDate } from "@/lib/utils";

function formatBillions(value: number) {
  return new Intl.NumberFormat("tr-TR", {
    maximumFractionDigits: 1,
  }).format(value / 1_000_000_000);
}

export function RevenueCard({ revenue }: { revenue: Revenue }) {
  return (
    <Card className="relative mt-3 w-full max-w-xl gap-0 overflow-hidden border border-white/10 bg-slate-950 py-0 text-white shadow-xl shadow-slate-950/10 ring-0">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-28 size-72 rounded-full bg-emerald-400/15 blur-3xl"
      />

      <CardHeader className="relative gap-5 px-5 pt-5 sm:px-7 sm:pt-7">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-300">
            <CircleDollarSign className="size-4" />
            Gelir özeti
          </div>
          <Badge className="border border-amber-300/20 bg-amber-300/10 text-amber-200 hover:bg-amber-300/10">
            Örnek veri
          </Badge>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-sm font-bold tracking-wide text-white ring-1 ring-white/10">
            {revenue.ticker.slice(0, 3)}
          </div>
          <div className="min-w-0">
            <CardTitle className="truncate text-lg font-semibold text-white">
              {revenue.companyName}
            </CardTitle>
            <CardDescription className="mt-1 text-slate-400">
              {revenue.ticker} <span className="px-1 text-slate-600">/</span>{" "}
              Gelir raporu
            </CardDescription>
          </div>
          <div className="ml-auto hidden items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5 text-xs text-slate-300 sm:flex">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            {revenue.filingForm}
          </div>
        </div>
      </CardHeader>

      <CardContent className="relative px-5 pb-5 pt-7 sm:px-7 sm:pb-7">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm text-slate-400">Raporlanan gelir</p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-5xl font-semibold tracking-[-0.06em] text-white sm:text-6xl">
                {formatBillions(revenue.value)}
              </span>
              <span className="text-sm font-medium uppercase tracking-wider text-emerald-300">
                milyar {revenue.currency}
              </span>
            </div>
          </div>
          <ArrowUpRight
            aria-hidden="true"
            className="mb-1 size-5 text-emerald-300"
          />
        </div>

        <p className="mt-2 font-mono text-sm text-slate-400">
          {formatCurrency(revenue.value, revenue.currency)}
        </p>

        <div className="my-6 h-px bg-gradient-to-r from-white/20 via-white/10 to-transparent" />

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/[0.06]">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-400">
              <CalendarDays className="size-3.5 text-emerald-300" />
              Dönem
            </div>
            <p className="mt-2 text-sm font-medium text-white">
              {formatDate(revenue.periodStart)}
              <span className="px-1.5 text-slate-500">—</span>
              {formatDate(revenue.periodEnd)}
            </p>
          </div>

          <div className="rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/[0.06]">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-400">
              <FileText className="size-3.5 text-emerald-300" />
              Rapor
            </div>
            <p className="mt-2 text-sm font-medium text-white">
              {revenue.filingForm}
              <span className="px-1.5 text-slate-500">·</span>
              {revenue.filedAt ? formatDate(revenue.filedAt) : "Tarih belirtilmedi"}
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-300/15 bg-amber-300/[0.06] px-3.5 py-3 text-xs leading-5 text-amber-100/80">
          <ShieldAlert className="mt-0.5 size-4 shrink-0 text-amber-300" />
          <p>
            <span className="font-semibold text-amber-200">
              Eğitim amaçlı örnek veri.
            </span>{" "}
            Gerçek SEC verisi değildir; finansal kararlar için kullanılmamalıdır.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
