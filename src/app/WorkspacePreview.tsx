"use client";

import { useRef, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  Bot,
  CheckCheck,
  ChevronDown,
  Clock3,
  LayoutGrid,
  FileText,
  MessagesSquare,
  PanelLeft,
  Search,
  Send,
  ShoppingBag,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Users,
  Wrench,
} from "lucide-react";
import { BrandMark } from "@/components/brand/BrandMark";
import styles from "./preview.module.css";

export const features = [
  { name: "Overview", icon: LayoutGrid, description: "See how many customers your agents helped this week." },
  {
    name: "Conversations",
    icon: MessagesSquare,
    description: "Open a chat, pause AI replies or write a message yourself.",
  },
  {
    name: "Chat Agents",
    icon: Bot,
    description: "Give your agent instructions and choose when a person should step in.",
  },
  {
    name: "Knowledge Base",
    icon: BookOpen,
    description: "Open a source to see the business details your agent uses.",
  },
  { name: "Tools", icon: Wrench, description: "Connect actions your agents can take during a chat." },
  { name: "Phone Numbers", icon: Smartphone, description: "See which agent answers each linked WhatsApp number." },
  { name: "Groups", icon: Users, description: "Choose which WhatsApp groups your agent can reply to." },
  {
    name: "Orders",
    icon: ShoppingBag,
    description: "Track orders taken in chat. Try changing an order’s status.",
  },
  { name: "Follow-ups", icon: Clock3, description: "Review and edit a follow-up draft before sending it." },
] as const;
export type Feature = (typeof features)[number]["name"];

const customers = [
  {
    name: "Sarah Johnson",
    time: "10:42 AM",
    messages: [
      "Hey! 👋 Do you have the Everyday Tote in black?",
      "Hi Sarah! Yes, the black Everyday Tote is in stock for $45. Would you like one?",
      "Yes please! Can I pick it up today?",
      "Of course! We’ll have it ready at the shop by 2 PM. Your order is #1042.",
    ],
  },
  {
    name: "James Wilson",
    time: "10:38 AM",
    messages: [
      "How long does delivery take?",
      "Standard delivery takes 3–5 business days. Express takes 1–2 days.",
      "Perfect, thank you!",
      "Happy to help, James! 😊",
    ],
  },
  {
    name: "Emily Chen",
    time: "10:24 AM",
    messages: [
      "Is the canvas backpack waterproof?",
      "It’s water-resistant, so it can handle a light shower.",
      "Do you have it in olive?",
      "Yes! The olive backpack is $65. Would you like me to set one aside?",
    ],
  },
  {
    name: "Daniel Brooks",
    time: "10:15 AM",
    messages: [
      "What time do you close?",
      "We’re open until 6 PM today.",
      "Great, I’ll stop by after work.",
      "See you soon!",
    ],
  },
  {
    name: "Priya Shah",
    time: "9:54 AM",
    messages: [
      "Can I return a gift?",
      "Yes! Bring the unused item and a gift receipt within 30 days.",
      "Can I exchange it instead?",
      "Absolutely. We can help you find a different color or style in store.",
    ],
  },
  {
    name: "Alex Morgan",
    time: "9:40 AM",
    messages: [
      "Do you have any leather wallets?",
      "We have a slim leather wallet in tan for $30.",
      "I’ll take one for pickup today.",
      "Your wallet is reserved under order #1041. We’re open until 6 PM.",
    ],
  },
];

function Avatar({ index }: { index: number }) {
  return (
    <span
      className={styles.avatar}
      aria-hidden="true"
      style={{
        backgroundPosition: `${(index % 3) * 50}% ${Math.floor(index / 3) * 100}%`,
      }}
    />
  );
}

function Switch({ active, toggle, label }: { active: boolean; toggle: () => void; label: string }) {
  return (
    <button className={styles.switch} role="switch" aria-checked={active} aria-label={label} onClick={toggle} />
  );
}

function Inbox() {
  const [selected, setSelected] = useState(0);
  const [listOpen, setListOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All chats");
  const [chats, setChats] = useState(() =>
    customers.map((c) => ({ ...c, active: true, replies: [] as string[] })),
  );
  const [message, setMessage] = useState("");
  const thread = useRef<HTMLDivElement>(null);
  const customer = chats[selected];
  const filtered = chats
    .map((c, index) => ({ ...c, index }))
    .filter(
      (c) =>
        c.name.toLowerCase().includes(search.trim().toLowerCase()) &&
        (filter === "All chats" || c.active === (filter === "AI active")),
    );

  function updateChat(changes: Partial<typeof customer>) {
    setChats(chats.map((chat, i) => (i === selected ? { ...chat, ...changes } : chat)));
  }

  return (
    <div className={styles.inbox} data-list={listOpen}>
      <div className={styles.contacts}>
        <div className={styles.contactsHead}>
          <h3>Conversations</h3>
          <label className={styles.filter} data-active={filter !== "All chats"}>
            <SlidersHorizontal size={17} />
            <select aria-label="Filter conversations" value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option>All chats</option>
              <option>AI active</option>
              <option>AI paused</option>
            </select>
          </label>
        </div>
        <label className={styles.search}>
          <Search size={16} />
          <input
            type="search"
            aria-label="Search conversations"
            placeholder="Search conversations"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        <div className={styles.people}>
          {filtered.map(({ name, time, index, messages, replies }) => (
            <button
              key={name}
              aria-pressed={index === selected}
              onClick={() => {
                setSelected(index);
                setListOpen(false);
                setMessage("");
                if (thread.current) thread.current.scrollTop = 0;
              }}
            >
              <Avatar index={index} />
              <span className={styles.person}>
                <strong>{name}</strong>
                <small>{replies.at(-1) || messages.at(-1)}</small>
              </span>
              <time>{replies.length ? "Now" : time}</time>
            </button>
          ))}
          {!filtered.length && <p>No matching chats</p>}
        </div>
      </div>

      <section className={styles.chat} aria-label={`Conversation with ${customer.name}`}>
        <div className={styles.chatHead}>
          <button className={styles.back} aria-label="All conversations" onClick={() => setListOpen(true)}>
            <ArrowLeft size={19} />
          </button>
          <Avatar index={selected} />
          <div className={styles.person}>
            <strong>{customer.name}</strong>
            <small>+1 (202) 555-014{selected}</small>
          </div>
          <div className={styles.ai} data-active={customer.active}>
            <Sparkles size={15} />
            {customer.active ? "AI active" : "AI paused"}
          </div>
          <Switch
            active={customer.active}
            label={`AI replies for ${customer.name}`}
            toggle={() => updateChat({ active: !customer.active })}
          />
        </div>
        <div className={styles.thread} ref={thread} aria-live="polite">
          <span className={styles.today}>Today</span>
          {[...customer.messages, ...customer.replies].map((text, i) => {
            const manual = i >= customer.messages.length;
            const outgoing = manual || i % 2 === 1;
            return (
              <div key={i} className={styles.bubble} data-outgoing={outgoing}>
                {outgoing && (
                  <b>
                    {!manual && <Sparkles size={13} />}
                    {manual ? "You" : "AI Agent"}
                  </b>
                )}
                <span className={manual ? "notranslate" : undefined}>{text}</span>
                <small>
                  {manual ? "Now" : customer.time}
                  {outgoing && <CheckCheck size={14} />}
                </small>
              </div>
            );
          })}
        </div>
        <form
          className={styles.compose}
          onSubmit={(e) => {
            e.preventDefault();
            if (!message.trim()) return;
            updateChat({ replies: [...customer.replies, message.trim()] });
            setMessage("");
            requestAnimationFrame(() => {
              if (thread.current) thread.current.scrollTop = thread.current.scrollHeight;
            });
          }}
        >
          <input
            aria-label="Demo message"
            placeholder="Type a demo reply…"
            value={message}
            maxLength={500}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button aria-label="Send demo reply" disabled={!message.trim()}>
            <Send size={17} />
          </button>
        </form>
      </section>
    </div>
  );
}

const sources = [
  [
    "Product catalog",
    "Everyday Tote · Black or sand · $45. Canvas Backpack · Olive or navy · $65. Slim Wallet · Tan · $30.",
  ],
  [
    "Shipping & pickup",
    "Standard shipping takes 3–5 business days. Express takes 1–2 days. Store pickup is available until 6 PM.",
  ],
  [
    "Returns & exchanges",
    "Bring unused items and the original receipt within 30 days. Gift receipts are accepted.",
  ],
];

const orders = [
  { number: 1042, customer: customers[0], item: "Everyday Tote · Black", status: "New" },
  { number: 1041, customer: customers[5], item: "Slim Wallet · Tan", status: "Confirmed" },
];

function FeaturePanel({ name }: { name: Feature }) {
  const [draft, setDraft] = useState(
    "Hi Emily! Still interested in the olive backpack? I can set one aside for pickup today.",
  );
  const [sent, setSent] = useState(false);
  const [settings, setSettings] = useState<Record<string, boolean>>({
    "Short replies": true,
    "Human handoff": true,
    "Take Order": true,
    "Send text": true,
    "Pickup updates": true,
  });
  const [statuses, setStatuses] = useState(() => orders.map((order) => order.status));
  function switches(items: string[]) {
    return items.map((title) => (
      <div className={styles.row} key={title}>
        {title}
        <Switch
          label={title}
          active={!!settings[title]}
          toggle={() => setSettings({ ...settings, [title]: !settings[title] })}
        />
      </div>
    ));
  }

  switch (name) {
    case "Chat Agents":
      return (
        <>
          <h4>Shop assistant</h4>
          <p>
            Answer product questions in a friendly tone. Confirm the item and pickup time before placing an order.
            Ask a teammate for help with refunds.
          </p>
          {switches(["Short replies", "Human handoff", "Voice messages", "Images"])}
        </>
      );
    case "Knowledge Base":
      return sources.map(([title, body]) => (
        <details key={title}>
          <summary>
            <FileText size={18} />
            {title}
            <ChevronDown size={16} />
          </summary>
          <p>{body}</p>
        </details>
      ));
    case "Tools":
      return (
        <>
          <h4>Shop assistant</h4>
          {switches(["Take Order", "Send text", "API request"])}
        </>
      );
    case "Groups":
      return switches(["Pickup updates", "Wholesale customers", "Weekend market", "Shop team"]);
    case "Phone Numbers":
      return ["Shop assistant", "Wholesale assistant"].map((agent, i) => (
        <div className={styles.row} key={agent}>
          <div>
            {agent}
            <p>+1 (202) 555-016{i}</p>
          </div>
          <b>Connected</b>
        </div>
      ));
    case "Orders":
      return orders.map(({ number, customer, item }, i) => (
        <div className={styles.row} key={number}>
          <Avatar index={customers.indexOf(customer)} />
          <div>
            #{number} · {customer.name}
            <p>{item}</p>
          </div>
          <select
            aria-label={`Order ${number} status`}
            value={statuses[i]}
            onChange={(e) => setStatuses(statuses.map((status, j) => (i === j ? e.target.value : status)))}
          >
            {["New", "Confirmed", "Processing", "Completed", "Cancelled"].map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </div>
      ));
    case "Follow-ups":
      return (
        <>
          <h4>Follow-up rule</h4>
          <p>Check in once after 24 hours if a customer asked about a product but hasn’t placed an order.</p>
          <div className={styles.row}>
            <Avatar index={2} />
            Emily Chen<b>{sent ? "Sent in demo" : "Draft"}</b>
          </div>
          <textarea
            aria-label="Follow-up draft"
            value={draft}
            readOnly={sent}
            onChange={(e) => setDraft(e.target.value)}
          />
          <button disabled={!draft.trim()} onClick={() => setSent(!sent)}>
            {sent ? "Edit again" : "Send demo follow-up"}
          </button>
        </>
      );
    case "Overview":
      return (
        <>
          <h4>Last 7 days</h4>
          <div className={styles.row}>
            <MessagesSquare size={18} />
            Active conversations <strong>84</strong>
          </div>
          <div className={styles.row}>
            <Sparkles size={18} />
            AI replies <strong>326</strong>
          </div>
          <div className={styles.row}>
            <Users size={18} />
            New contacts <strong>37</strong>
          </div>
          <div className={styles.row}>
            <ShoppingBag size={18} />
            Orders <strong>21</strong>
          </div>
        </>
      );
  }
}

type PreviewProps = { section: Feature; onSelect: (name: Feature) => void };

export function WorkspacePreview({ section, onSelect }: PreviewProps) {
  const [collapsed, setCollapsed] = useState(false);
  const feature = features.find((f) => f.name === section)!;
  return (
    <div className={styles.workspace} data-collapsed={collapsed}>
      <div className={styles.sidebar}>
        <div className={styles.logo}>
          <span>
            <BrandMark />
          </span>
          <strong className="notranslate">Wapzora</strong>
          <small>Demo</small>
          <button aria-label="Toggle sidebar" aria-expanded={!collapsed} onClick={() => setCollapsed(!collapsed)}>
            <PanelLeft size={17} />
          </button>
        </div>
        <nav aria-label="Demo features">
          {features.map(({ name, icon: Icon }) => (
            <button
              key={name}
              aria-label={name}
              title={name}
              aria-pressed={section === name}
              onClick={() => onSelect(name)}
            >
              <Icon size={17} />
              <span>{name}</span>
            </button>
          ))}
        </nav>
        <label className={styles.mobileMenu}>
          <select
            aria-label="Explore features"
            value={section}
            onChange={(e) => onSelect(e.target.value as Feature)}
          >
            {features.map(({ name }) => (
              <option key={name}>{name}</option>
            ))}
          </select>
          <ChevronDown size={16} />
        </label>
        <span className={styles.demo}>Interactive demo</span>
      </div>
      <div hidden={section !== "Conversations"} className={styles.inboxWrap}>
        <Inbox />
      </div>
      <section hidden={section === "Conversations"} className={styles.panel}>
        <h3>
          <feature.icon size={24} />
          {section}
        </h3>
        <p>{feature.description}</p>
        <FeaturePanel name={section} />
      </section>
    </div>
  );
}
