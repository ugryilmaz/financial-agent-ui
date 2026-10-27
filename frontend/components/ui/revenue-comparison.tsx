import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { RevenueComparison } from "@/lib/schemas/agent";
import { formatCurrency, formatDate } from "@/lib/utils";

export function RevenueComparison({
  comparison,
}: {
  comparison: RevenueComparison;
}) {
  return (
    <Card className="mt-3 w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Gelir karşılaştırması</CardTitle>
        <p className="text-sm text-muted-foreground">
          {comparison.companies.length} şirketin raporlanan gelirleri
        </p>
      </CardHeader>

      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <thead>
              <tr className="border-b text-left text-muted-foreground">
                <th className="py-3 pr-4">Şirket</th>
                <th className="py-3 pr-4">Gelir</th>
                <th className="py-3">Raporlama dönemi</th>
              </tr>
            </thead>

            <tbody>
              {comparison.companies.map((company) => (
                <tr key={company.ticker} className="border-b last:border-0">
                  <td className="py-3 pr-4">
                    <p className="font-medium">{company.companyName}</p>
                    <Badge variant="outline" className="mt-1">
                      {company.ticker}
                    </Badge>
                  </td>

                  <td className="py-3 pr-4 whitespace-nowrap">
                    {formatCurrency(company.value, company.currency)}
                  </td>

                  <td className="py-3 whitespace-nowrap">
                    {formatDate(company.periodStart)}
                    {" – "}
                    {formatDate(company.periodEnd)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-xs text-muted-foreground">
          Gelirleri yorumlarken şirketlerin raporlama dönemlerini de
          karşılaştır.
        </p>
      </CardContent>
    </Card>
  );
}
