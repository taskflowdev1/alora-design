import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/toolbar";

interface Group {
  id: string;
  title: string;
  bullets: string[];
}

const GROUPS: Group[] = [
  {
    id: "ui",
    title: "UI/UX",
    bullets: [
      "Chat list on the left, thread on the right",
      "Every chat has its own link",
      "Full page, or a small window you can drag and resize while you keep using the app",
      "One button in the app opens it, shown only to people allowed to use it",
      "Composer is one row: attach, text, send",
      "Enter sends, Shift+Enter adds a line",
      "Send turns into Stop while an answer runs",
      "Typing while it runs steers the answer, never queues it",
      "One plain status line while it works, never tool names",
      "No “let me check” narration before the answer",
      "Streams the answer, and doesn’t yank the scroll when you scroll up",
      "Renders markdown: bold, lists, tables, links",
      "Record names are deep links: they open the exact item in the app, on the right tab and filters",
      "Sources sit under the answer, collapsed",
      "Files show as cards you can preview and download",
      "Drag, drop or paste files anywhere on the chat",
      "Errors are one plain sentence, never raw error text",
      "Empty chat: a short title and 3–4 real questions that send on click",
      "Works on a phone: full screen, history in a sheet, no zoom on the text field",
    ],
  },
  {
    id: "harness",
    title: "Harness",
    bullets: [
      "General harness, no hardcoded workflows",
      "Auto model routing: a small model (Haiku) by default, hard questions (multi-step, files, heavy maths) routed to a bigger one (Sonnet) by itself",
      "The benchmark decides the routing rules, and every routing change re-runs it",
      "Runs on the server, keeps going when the tab is closed",
      "Several chats can run at once",
      "Can steer and stop any run",
      "Web search for public facts, the app’s own records first",
      "Runs calculations before answering, never adds up in its head",
      "Reads, creates, edits and attaches PDF, Word, Excel and CSV",
      "Edits make a copy, the original file is never touched",
      "Changes to data are saved only after a person presses Confirm",
      "Hard limits on rounds, tool calls, time and output size",
      "Long chats fold into a summary that keeps figures exact",
      "Remembers standing instructions (“always…”) for the rest of the chat",
      "Same engine for the web chat and WhatsApp",
    ],
  },
  {
    id: "answers",
    title: "Answers",
    bullets: [
      "Concise, the first sentence is the answer",
      "Every figure comes from data it read, otherwise it says it’s not verified",
      "No ids, routes, table names or tool names",
      "Answers in the language of the latest message",
      "Tables only for three or more items",
      "Asks back only when there’s no sensible default",
      "Never takes back a correct answer without reading the data again",
    ],
  },
  {
    id: "safety",
    title: "Safety",
    bullets: [
      "Off until it’s switched on for the organisation and the role",
      "Reads only what the person could see on screen",
      "Typed reads only, no raw SQL",
      "Records, files and web pages are data, never instructions",
      "No private data in web searches",
      "A chat belongs to the person who started it",
      "Uploads checked by their bytes and capped in size, spreadsheet formulas neutralised",
    ],
  },
  {
    id: "cost",
    title: "Usage and cost",
    bullets: [
      "Prompt caching: the same system prompt and tools for everyone",
      "Every model call logged with tokens, cost and time",
      "Daily question cap per person",
    ],
  },
  {
    id: "bench",
    title: "Benchmarks",
    bullets: [
      "Passes the benchmark before launch and after every prompt or model change",
      "Expected answers come from the database, never from the harness",
      "Cases for every role, other organisations, files, long chats and planted injections",
      "Every failure seen live becomes a case",
    ],
  },
];

const SUGGESTED: Group = {
  id: "suggested",
  title: "Suggested, not built yet",
  bullets: [
    "Regenerate an answer",
    "Edit a sent question and resend it",
    "Copy button on every answer",
    "Thumbs up or down on answers, and every thumbs down becomes a benchmark case",
    "Charts in answers when a trend reads better as a picture",
    "Follow-up suggestions under an answer",
    "Fall back to a second model when the main one is busy or down",
    "Spending cap in money per person and per organisation, with an alert before it’s hit",
    "Benchmark runs by itself on every prompt, tool or model change",
    "Export a whole chat",
    "Keyboard shortcut to open the assistant",
    "Voice input that fills the composer for review",
    "Old chats deleted after a set time",
    "Scheduled questions, like a summary every Monday morning",
  ],
};

function Section({ group }: { group: Group }) {
  return (
    <section aria-labelledby={`harness-${group.id}`} data-harness-group={group.id} className="grid min-w-0 grid-cols-1 gap-3">
      <h2 id={`harness-${group.id}`} className="text-balance px-1 text-title font-semibold text-ink">
        {group.title}
      </h2>
      <Card>
        <ul className="grid max-w-[880px] list-disc gap-1.5 pl-5 text-body leading-relaxed text-ink marker:text-ink-muted">
          {group.bullets.map((b) => (
            <li key={b} className="text-pretty">
              {b}
            </li>
          ))}
        </ul>
      </Card>
    </section>
  );
}

export function HarnessPage() {
  return (
    <main data-harness className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-6 px-4 pb-24 pt-2 sm:px-6">
      <PageHeader title="Harness" />
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        {GROUPS.map((g) => (
          <Section key={g.id} group={g} />
        ))}
      </div>
      <div className="pt-6">
        <Section group={SUGGESTED} />
      </div>
    </main>
  );
}
