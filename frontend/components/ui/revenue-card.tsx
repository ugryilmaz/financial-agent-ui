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

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(value);
}

function formatDate(value: string): string {
  return new Intl.DateTimeFormat("tr-TR", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

export function RevenueCard({ revenue }: { revenue: Revenue }) {
  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div>
            <Badge variant="secondary">SEC EDGAR</Badge>

            <CardTitle className="mt-3">{revenue.companyName}</CardTitle>

            <CardDescription className="mt-1">
              {revenue.ticker} · Bildirilen dönem geliri
            </CardDescription>
          </div>

          <Badge variant="outline">{revenue.filingForm}</Badge>
        </div>
      </CardHeader>

      <CardContent>
        <p className="text-3xl font-semibold tracking-tight">
          {formatCurrency(revenue.value)}
        </p>

        <p className="mt-1 text-sm text-muted-foreground">{revenue.currency}</p>

        <Separator className="my-5" />

        <dl className="grid grid-cols-2 gap-5">
          <div>
            <dt className="text-sm text-muted-foreground">Dönem başlangıcı</dt>
            <dd className="mt-1 text-sm font-medium">
              {formatDate(revenue.periodStart)}
            </dd>
          </div>

          <div>
            <dt className="text-sm text-muted-foreground">Dönem bitişi</dt>
            <dd className="mt-1 text-sm font-medium">
              {formatDate(revenue.periodEnd)}
            </dd>
          </div>

          <div>
            <dt className="text-sm text-muted-foreground">Bildirim tarihi</dt>
            <dd className="mt-1 text-sm font-medium">
              {revenue.filedAt ? formatDate(revenue.filedAt) : "Belirtilmemiş"}
            </dd>
          </div>
        </dl>

        <Separator className="my-5" />

        <a
          href={revenue.sourceUrl}
          target="_blank"
          rel="noreferrer"
          className="text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          SEC kaynak verisini aç ↗
        </a>
      </CardContent>
    </Card>
  );
}
