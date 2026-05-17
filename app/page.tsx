export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">

      {/* Hero */}
      <section className="text-center mb-24">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          AI Prompt Management
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Find Expensive Tokens<br />in Your AI Prompts
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Tokenize your prompts, calculate real costs per token using provider pricing, and get smarter synonym replacements — without losing meaning.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Get Access — $19/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-4">Cancel anytime. Instant access.</p>

        <div className="mt-14 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left">
          <p className="text-xs text-[#8b949e] uppercase tracking-widest mb-3 font-semibold">Example Analysis</p>
          <div className="font-mono text-sm space-y-2">
            <div className="flex justify-between">
              <span className="text-[#c9d1d9]">"utilize" <span className="text-[#f85149]">↑ costly</span></span>
              <span className="text-[#3fb950]">→ "use" saves 2 tokens</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#c9d1d9]">"in order to" <span className="text-[#f85149]">↑ costly</span></span>
              <span className="text-[#3fb950]">→ "to" saves 3 tokens</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#c9d1d9]">"demonstrate" <span className="text-[#f85149]">↑ costly</span></span>
              <span className="text-[#3fb950]">→ "show" saves 2 tokens</span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-[#30363d] flex justify-between text-sm">
            <span className="text-[#8b949e]">Estimated monthly savings</span>
            <span className="text-[#58a6ff] font-bold">~$47.20 on GPT-4o</span>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$19</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited prompt analyses",
              "GPT-4o, Claude, Gemini pricing",
              "Synonym & phrase optimizer",
              "File upload + paste support",
              "Real-time cost breakdown",
              "Export optimized prompts"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#3fb950] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Start Saving Tokens
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does the token cost analysis work?</h3>
            <p className="text-[#8b949e] text-sm">We tokenize your prompt using provider-specific tokenizers (tiktoken for OpenAI, etc.), then multiply token counts by current per-token pricing to show you exactly where your money goes.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Will replacing tokens change my prompt's meaning?</h3>
            <p className="text-[#8b949e] text-sm">Our optimizer only suggests semantically equivalent alternatives — shorter words and phrases that preserve intent. You review every suggestion before applying it.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Which AI providers are supported?</h3>
            <p className="text-[#8b949e] text-sm">OpenAI (GPT-4o, GPT-4, GPT-3.5), Anthropic (Claude 3.5), and Google (Gemini 1.5 Pro). More providers added regularly based on user requests.</p>
          </div>
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs border-t border-[#30363d] pt-8">
        © {new Date().getFullYear()} Prompt Token Waste Finder. All rights reserved.
      </footer>
    </main>
  )
}
