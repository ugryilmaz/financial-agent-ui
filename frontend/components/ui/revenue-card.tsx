import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { Revenue } from "@/lib/schemas/agent";
import { formatCurrency, formatDate } from "@/lib/utils";
import { CalendarDays, ExternalLink, TrendingUp } from "lucide-react";

function Detail({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof CalendarDays;
  label: string;
  value: string;
}) {
  return (
    <div className="flex gap-3">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted">
        <Icon className="size-4 text-muted-foreground" />
      </div>

      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="mt-1 text-sm font-medium">{value}</p>
      </div>
    </div>
  );
}

export function RevenueCard({ revenue }: { revenue: Revenue }) {
  return (
    <Card className="mt-3 w-full max-w-xl overflow-hidden gap-0">
      <div className="h-1 bg-primary" />

      <CardHeader className="pb-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <TrendingUp className="size-5 text-primary" />
            </div>

            <div className="min-w-0">
              <CardTitle className="text-base">{revenue.companyName}</CardTitle>

              <CardDescription className="mt-1">
                {revenue.ticker} · Gelir raporu
              </CardDescription>
            </div>
          </div>

          <Badge variant="secondary">{revenue.filingForm}</Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="rounded-xl bg-muted/50 p-4">
          <p className="text-sm text-muted-foreground">Raporlanan gelir</p>

          <p className="mt-2 text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">
            <span className="ml-2 text-base font-medium text-muted-foreground">
              milyar {revenue.currency}
            </span>
          </p>

          <p className="mt-2 text-sm text-muted-foreground">
            {formatCurrency(revenue.value, revenue.currency)}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Detail
            icon={CalendarDays}
            label="Raporlama dönemi"
            value={`${formatDate(revenue.periodStart)} – ${formatDate(revenue.periodEnd)}`}
          />
        </div>

        <div className="flex items-center justify-between gap-3 border-t pt-4">
          <div>
            <p className="text-sm font-medium">Veri kaynağı</p>
            <p className="mt-1 text-xs text-muted-foreground">
              U.S. Securities and Exchange Commission
            </p>
          </div>

          <a
            href={revenue.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="SEC kaynağını yeni sekmede aç"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors hover:bg-accent"
          >
            SEC
            <ExternalLink className="size-3.5" />
          </a>
        </div>
      </CardContent>
    </Card>
  );
}
