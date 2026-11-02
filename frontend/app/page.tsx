"use client";

import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { ArrowUp, ArrowUpRight, LoaderCircle } from "lucide-react";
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

import { RevenueCard } from "@/components/ui/revenue-card";
import { RevenueComparison } from "@/components/ui/revenue-comparison";
import {
  revenueComparisonSchema,
  revenueSchema,
  type AgentStep,
  type Revenue,
  type RevenueComparison as RevenueComparisonData,
} from "@/lib/schemas/agent";
import { Badge } from "@/components/ui/badge";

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
  revenue?: Revenue;
  comparison?: RevenueComparisonData;
};

const SUGGESTED_COMPANIES = [
  {
    ticker: "AAPL",
    name: "Apple",
  },
  {
    ticker: "MSFT",
    name: "Microsoft",
  },
  {
    ticker: "NVDA",
    name: "NVIDIA",
  },
];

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
      const response = await fetch(`http://127.0.0.1:3000/api/chat/ask`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const payload = (await response.json()) as ChatResponse;

      console.log("payload:", payload);

      if (!response.ok) {
        const errorMessage = "Backend isteği başarısız oldu.";
        throw new Error(errorMessage);
      }

      const answer = payload.data?.answer;
      const steps = payload.data?.steps;

      let revenue: Revenue | undefined;
      let comparison: RevenueComparisonData | undefined;
      for (const step of steps ?? []) {
        for (const result of step.toolResults ?? []) {
          if (result.toolName === "getLatestQuarterRevenue") {
            const parsedRevenue = revenueSchema.safeParse(result.output);

            if (!parsedRevenue.success) {
              throw new Error("Validasyon hatası");
            }
            revenue = parsedRevenue.data;
          }
          if (result.toolName === "compareCompanyRevenue") {
            const parsed = revenueComparisonSchema.safeParse(result.output);

            if (!parsed.success) {
              throw new Error("Geçersiz karşılaştırma verisi");
            }

            comparison = parsed.data;
          }
        }
      }

      if (typeof answer !== "string") {
        throw new Error(
          `Beklenmeyen backend yanıtı: ${JSON.stringify(payload)}`,
        );
      }

      setMessages((current) =>
        current.map((item) =>
          item.id === assistantMessageId
            ? {
                ...item,
                content: answer,
                revenue,
                comparison,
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
        <div className="flex items-center gap-2">
          <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <ArrowUpRight className="size-5" />
          </div>

          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              Financial Agent
            </h1>
            <p className="text-sm text-muted-foreground">
              Şirketlerin finansal gelir verilerini keşfet.
            </p>
          </div>
        </div>
      </header>

      <section className="min-h-0 flex-1">
        <MessageScrollerProvider autoScroll>
          <MessageScroller>
            <MessageScrollerViewport>
              <MessageScrollerContent>
                {messages.length === 0 && (
                  <div className="flex min-h-[360px] flex-col justify-center px-1 sm:px-4">
                    <div className="mb-7">
                      <Badge variant="secondary" className="mb-3">
                        Financial data assistant
                      </Badge>

                      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                        Hangi şirketi inceleyelim?
                      </h2>

                      <p className="mt-2 max-w-lg text-sm leading-6 text-muted-foreground">
                        AAPL, MSFT veya NVDA için eğitim amaçlı mock gelir
                        verilerini sorgulayalım. Veriler gerçek SEC verisi
                        değildir.
                      </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-3">
                      {SUGGESTED_COMPANIES.map((company) => (
                        <button
                          key={company.ticker}
                          type="button"
                          disabled={isLoading}
                          onClick={() => console.log("test")}
                          className="group rounded-xl border bg-card p-4 text-left transition-colors hover:border-primary/50 hover:bg-accent disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <div className="mb-4 flex items-start justify-between gap-2">
                            <Badge variant="outline">{company.ticker}</Badge>

                            <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </div>

                          <p className="font-medium">{company.name}</p>

                          <p className="mt-4 text-xs text-muted-foreground">
                            Gelir verisini getir
                          </p>
                        </button>
                      ))}
                    </div>

                    <p className="mt-5 text-xs text-muted-foreground">
                      Başka bir şirket kodunu da mesaj alanına yazabilirsin.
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
                      className="px-1 py-1 sm:px-2"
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
                          {item.comparison && (
                            <RevenueComparison comparison={item.comparison} />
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
            placeholder="Bir şirket kodu veya finansal soru yaz..."
            className="p-3"
            disabled={isLoading}
            rows={2}
            aria-label="Mesajın"
          />

          <InputGroupAddon align="block-end">
            <span className="text-xs text-muted-foreground">
              {isLoading ? "Analiz ediliyor..." : "Financial Agent"}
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
