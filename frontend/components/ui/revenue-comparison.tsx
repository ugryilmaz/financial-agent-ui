import { BarChart3, CalendarDays, ShieldAlert, Trophy } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { RevenueComparison } from "@/lib/schemas/agent";
import { formatCurrency, formatDate } from "@/lib/utils";

const accents = [
  {
    bar: "bg-emerald-400",
    badge: "bg-emerald-400/10 text-emerald-300 ring-emerald-400/20",
  },
  {
    bar: "bg-sky-400",
    badge: "bg-sky-400/10 text-sky-300 ring-sky-400/20",
  },
  {
    bar: "bg-violet-400",
    badge: "bg-violet-400/10 text-violet-300 ring-violet-400/20",
  },
  {
    bar: "bg-amber-400",
    badge: "bg-amber-400/10 text-amber-300 ring-amber-400/20",
  },
  {
    bar: "bg-rose-400",
    badge: "bg-rose-400/10 text-rose-300 ring-rose-400/20",
  },
];

export function RevenueComparison({
  comparison,
}: {
  comparison: RevenueComparison;
}) {
  const rankedCompanies = [...comparison.companies].sort(
    (first, second) => second.value - first.value,
  );
  const highestRevenue = Math.max(0, ...rankedCompanies.map(({ value }) => value));
  const leader = rankedCompanies[0];

  return (
    <Card className="mt-3 w-full max-w-2xl gap-0 overflow-hidden border border-slate-200/80 bg-white shadow-lg shadow-slate-950/[0.04]">
      <CardHeader className="gap-4 border-b border-slate-100 bg-gradient-to-br from-slate-50 to-white px-5 py-5 sm:px-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              <BarChart3 className="size-4 text-emerald-600" />
              Şirket karşılaştırması
            </div>
            <CardTitle className="text-xl font-semibold tracking-tight text-slate-950">
              Gelir karşılaştırması
            </CardTitle>
            <p className="mt-1.5 text-sm text-slate-500">
              {comparison.companies.length} şirket · raporlanan gelir
            </p>
          </div>
          <Badge className="shrink-0 border border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-50">
            Mock data
          </Badge>
        </div>

        {leader && (
          <div className="flex items-center gap-3 rounded-2xl bg-slate-950 px-4 py-3 text-white">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-amber-300/15 text-amber-300">
              <Trophy className="size-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                En yüksek raporlanan gelir
              </p>
              <p className="mt-0.5 truncate text-sm font-semibold">
                {leader.companyName}
                <span className="ml-2 font-normal text-slate-400">
                  {leader.ticker}
                </span>
              </p>
            </div>
            <p className="shrink-0 text-right text-sm font-semibold tabular-nums">
              {formatCurrency(leader.value, leader.currency)}
            </p>
          </div>
        )}
      </CardHeader>

      <CardContent className="space-y-2.5 px-4 py-4 sm:px-6 sm:py-5">
        {rankedCompanies.map((company, index) => {
          const accent = accents[index % accents.length] ?? accents[0]!;
          const relativeWidth =
            highestRevenue > 0
              ? Math.max(0, (company.value / highestRevenue) * 100)
              : 0;

          return (
            <div
              key={company.ticker}
              className="rounded-2xl border border-slate-100 bg-white p-3.5 transition-colors hover:border-slate-200 hover:bg-slate-50/70 sm:p-4"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex size-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold ring-1 ${accent.badge}`}
                >
                  {company.ticker.slice(0, 3)}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <p className="truncate text-sm font-semibold text-slate-900">
                      {company.companyName}
                    </p>
                    <Badge
                      variant="outline"
                      className="h-5 px-1.5 text-[10px] font-medium text-slate-500"
                    >
                      {company.ticker}
                    </Badge>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      role="meter"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={Math.round(relativeWidth)}
                      aria-label={`${company.ticker}, en yüksek gelire göre`}
                      className={`h-full rounded-full transition-[width] duration-500 ${accent.bar}`}
                      style={{ width: `${relativeWidth}%` }}
                    />
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  <p className="text-sm font-semibold tabular-nums text-slate-950 sm:text-base">
                    {formatCurrency(company.value, company.currency)}
                  </p>
                  <p className="mt-1 flex items-center justify-end gap-1 text-[11px] text-slate-500">
                    <CalendarDays className="size-3" />
                    {formatDate(company.periodStart)} –{" "}
                    {formatDate(company.periodEnd)}
                  </p>
                </div>
              </div>
            </div>
          );
        })}

        <div className="flex items-start gap-2 border-t border-slate-100 pt-4 text-xs leading-5 text-slate-500">
          <ShieldAlert className="mt-0.5 size-4 shrink-0 text-amber-600" />
          <p>
            Gösterge çubukları listedeki en yüksek değere göre ölçeklenmiştir.
            Veriler eğitim amaçlıdır, gerçek SEC verisi değildir.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
