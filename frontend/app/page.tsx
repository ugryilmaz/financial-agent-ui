"use client";

import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { ArrowUp, ExternalLink, LoaderCircle } from "lucide-react";

import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Message, MessageContent } from "@/components/ui/message";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type RevenueData = {
  ticker: string;
  companyName: string;
  metric: string;
  value: number;
  currency: string;
  periodStart: string;
  periodEnd: string;
  filedAt: string;
  filingForm: string;
  sourceUrl: string;
};

type ToolResult = {
  toolName?: string;
  output?: unknown;
};

type AgentStep = {
  toolResults?: ToolResult[];
};

type ChatResponse = {
  data?: {
    answer?: unknown;
    steps?: AgentStep[];
  };
  message?: unknown;
  error?: unknown;
};

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  revenue?: RevenueData;
};

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:3000";

function isRevenueData(value: unknown): value is RevenueData {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const data = value as Record<string, unknown>;

  return (
    typeof data.ticker === "string" &&
    typeof data.companyName === "string" &&
    typeof data.metric === "string" &&
    typeof data.value === "number" &&
    Number.isFinite(data.value) &&
    typeof data.currency === "string" &&
    typeof data.periodStart === "string" &&
    typeof data.periodEnd === "string" &&
    typeof data.filedAt === "string" &&
    typeof data.filingForm === "string" &&
    typeof data.sourceUrl === "string" &&
    data.sourceUrl.startsWith("https://")
  );
}

function getRevenueData(
  steps: AgentStep[] | undefined,
): RevenueData | undefined {
  for (const step of steps ?? []) {
    for (const result of step.toolResults ?? []) {
      if (result.toolName !== "getLatestQuarterRevenue") {
        continue;
      }

      if (isRevenueData(result.output)) {
        return result.output;
      }
    }
  }

  return undefined;
}

function formatBillions(value: number): string {
  return new Intl.NumberFormat("tr-TR", {
    maximumFractionDigits: 3,
  }).format(value / 1_000_000_000);
}

function formatCurrency(value: number, currency: string): string {
  try {
    return new Intl.NumberFormat("tr-TR", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(value);
  } catch {
    return `${value.toLocaleString("tr-TR")} ${currency}`;
  }
}

function formatDate(value: string): string {
  const date = new Date(`${value}T12:00:00`);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function RevenueCard({ revenue }: { revenue: RevenueData }) {
  return (
    <Card className="mt-3 w-full max-w-xl">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <CardTitle className="text-base">{revenue.companyName}</CardTitle>

            <CardDescription className="mt-1">
              {revenue.ticker} · SEC finansal verisi
            </CardDescription>
          </div>

          <Badge variant="secondary">Form {revenue.filingForm}</Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div>
          <p className="text-sm text-muted-foreground">Bildirilen gelir</p>

          <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums">
            {formatBillions(revenue.value)} milyar {revenue.currency}
          </p>

          <p className="mt-1 text-sm text-muted-foreground">
            {formatCurrency(revenue.value, revenue.currency)}
          </p>
        </div>

        <div className="grid gap-4 border-t pt-4 sm:grid-cols-2">
          <div>
            <p className="text-sm text-muted-foreground">Raporlama dönemi</p>

            <p className="mt-1 text-sm font-medium">
              {formatDate(revenue.periodStart)}
              {" – "}
              {formatDate(revenue.periodEnd)}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Dosyalama tarihi</p>

            <p className="mt-1 text-sm font-medium">
              {formatDate(revenue.filedAt)}
            </p>
          </div>
        </div>

        <div className="border-t pt-3">
          <a
            href={revenue.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4"
          >
            SEC kaynağını görüntüle
            <ExternalLink className="size-3.5" />
          </a>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Home() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);

  function handleInputKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      formRef.current?.requestSubmit();
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const message = input.trim();

    if (!message || isLoading) {
      return;
    }

    const requestId = crypto.randomUUID();
    const assistantMessageId = `${requestId}-assistant`;

    setMessages((current) => [
      ...current,
      {
        id: `${requestId}-user`,
        role: "user",
        content: message,
      },
      {
        id: assistantMessageId,
        role: "assistant",
        content: "Finansal veriler inceleniyor...",
      },
    ]);

    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/chat/ask`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const payload = (await response.json()) as ChatResponse;

      if (!response.ok) {
        const errorMessage =
          typeof payload.message === "string"
            ? payload.message
            : typeof payload.error === "string"
              ? payload.error
              : "Backend isteği başarısız oldu.";

        throw new Error(errorMessage);
      }

      const answer = payload.data?.answer;

      if (typeof answer !== "string") {
        throw new Error(
          `Beklenmeyen backend yanıtı: ${JSON.stringify(payload)}`,
        );
      }

      const revenue = getRevenueData(payload.data?.steps);

      // Yapılandırılmış SEC verisi varsa dönemi tek çeyrek
      // olarak nitelendiren model metnini göstermiyoruz.
      const displayedAnswer = revenue
        ? "SEC kaydından alınan gelir verisi aşağıda. Tutar, kartta belirtilen raporlama döneminin toplamıdır; tek çeyrek geliri olarak değerlendirilmemelidir."
        : answer;

      setMessages((current) =>
        current.map((item) =>
          item.id === assistantMessageId
            ? {
                ...item,
                content: displayedAnswer,
                revenue,
              }
            : item,
        ),
      );
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Beklenmeyen bir hata oluştu.";

      setMessages((current) =>
        current.map((item) =>
          item.id === assistantMessageId
            ? {
                ...item,
                content: `İstek başarısız oldu: ${errorMessage}`,
                revenue: undefined,
              }
            : item,
        ),
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="mx-auto flex h-dvh w-full max-w-4xl flex-col px-4 py-6">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight">
          Financial Agent
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Şirketlerin finansal verilerini doğal dille sorgula.
        </p>
      </header>

      <section className="min-h-0 flex-1">
        <MessageScrollerProvider autoScroll>
          <MessageScroller>
            <MessageScrollerViewport>
              <MessageScrollerContent>
                {messages.length === 0 && (
                  <div className="flex min-h-[300px] flex-col items-center justify-center px-6 text-center">
                    <h2 className="text-lg font-medium">
                      Bugün hangi şirketi inceleyelim?
                    </h2>

                    <p className="mt-2 max-w-md text-sm text-muted-foreground">
                      Örneğin, AAPL şirketinin finansal gelir verisini getir.
                    </p>
                  </div>
                )}

                {messages.map((item) => {
                  const isUser = item.role === "user";

                  return (
                    <MessageScrollerItem
                      key={item.id}
                      messageId={item.id}
                      scrollAnchor
                    >
                      <Message align={isUser ? "end" : "start"}>
                        <MessageContent>
                          <Bubble
                            align={isUser ? "end" : "start"}
                            variant={isUser ? "muted" : "default"}
                          >
                            <BubbleContent>{item.content}</BubbleContent>
                          </Bubble>

                          {item.revenue && (
                            <RevenueCard revenue={item.revenue} />
                          )}
                        </MessageContent>
                      </Message>
                    </MessageScrollerItem>
                  );
                })}
              </MessageScrollerContent>
            </MessageScrollerViewport>

            <MessageScrollerButton />
          </MessageScroller>
        </MessageScrollerProvider>
      </section>

      <form ref={formRef} onSubmit={handleSubmit} className="mt-4">
        <InputGroup>
          <InputGroupTextarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Bir finansal soru sor..."
            className="p-3"
            disabled={isLoading}
            rows={2}
            aria-label="Mesajın"
          />

          <InputGroupAddon align="block-end">
            <span className="text-xs text-muted-foreground">
              Financial Agent
            </span>

            <InputGroupButton
              type="submit"
              size="icon-sm"
              variant="default"
              className="ml-auto rounded-full"
              disabled={isLoading || !input.trim()}
              aria-label="Mesajı gönder"
            >
              {isLoading ? (
                <LoaderCircle className="animate-spin" />
              ) : (
                <ArrowUp />
              )}
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </form>
    </main>
  );
}
