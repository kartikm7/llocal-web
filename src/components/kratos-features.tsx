const features = [
  {
    index: "01",
    title: "Modes",
    tag: "build · discuss · court",
    body: "Build implements only what you already know. Discuss explains without writing. Court remembers what you've proven.",
  },
  {
    index: "02",
    title: "Memory",
    tag: "knowledge base",
    body: "A Markdown knowledge base at /.kratos/Memories. Kratos checks what you've actually solved before touching your code.",
  },
  {
    index: "03",
    title: "Providers",
    tag: "/connect · /model",
    body: "Use an API key, or point it at a local Ollama, llama.cpp or LM Studio server.",
  },
  {
    index: "04",
    title: "MCP",
    tag: "/connect-mcp",
    body: "Add stdio or remote MCP servers whenever you need another tool.",
  },
  {
    index: "05",
    title: "Hints",
    tag: "read-only by default",
    body: "When you're stuck, you get a pointer that makes you think — never a ready-made fix.",
  },
  {
    index: "06",
    title: "Terminal",
    tag: "15+ themes",
    body: "Multiline input, resumable chats, effort controls and themes like Nord and Catppuccin.",
  },
];

export function KratosFeatures() {
  return (
    <section className="mx-auto mt-20 w-full max-w-5xl md:mt-28">
      <div className="mb-6 flex items-center gap-3">
        <span className="font-mono text-orange-600 dark:text-[#ffa500]">{"//"}</span>
        <h2 className="font-mono text-lg tracking-tight md:text-xl">features</h2>
        <span className="h-px flex-1 bg-foreground/15" />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <article
            key={feature.index}
            className="group flex h-full flex-col gap-2 border border-foreground/15 bg-background p-5 text-left transition-colors duration-200 hover:border-orange-500 dark:hover:border-[#ffa500]"
          >
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-mono text-sm text-foreground">{feature.title}</h3>
              <span className="font-mono text-[10px] text-orange-600 dark:text-[#ffa500]">
                {feature.index}
              </span>
            </div>
            <p className="font-sans text-xs leading-relaxed text-foreground/70 md:text-sm">
              {feature.body}
            </p>
            <span className="mt-auto pt-2 font-mono text-[10px] text-foreground/40">
              {feature.tag}
            </span>
          </article>
        ))}
      </div>

      <p className="mt-8 text-center font-mono text-xs text-foreground/40">
        aims to assist, not replace.
      </p>
    </section>
  );
}
