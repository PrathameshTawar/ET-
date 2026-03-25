import { motion } from 'framer-motion';

const nodes = [
  'Knowledge',
  'Strategy',
  'Content',
  'Compliance',
  'Engagement',
  'Localization',
  'Formatter',
  'Human Review',
];

export default function AgentPipeline({ currentStep = 0 }: { currentStep?: number }) {
  return (
    <div className="glass-card rounded-2xl border-cyan-300/10 p-4">
      <div className="mb-2 text-xs uppercase tracking-wide text-slate-400">Live Agent Pipeline</div>
      <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
        {nodes.map((label, index) => {
          const active = index <= currentStep;
          return (
            <motion.div
              key={label}
              initial={{ opacity: 0.5, scale: 0.95 }}
              animate={{ opacity: 1, scale: active ? [1, 1.08, 1] : 1 }}
              transition={{ duration: active ? 0.8 : 0.4, repeat: active ? Infinity : 0 }}
              className={`rounded-xl border p-2 text-center text-[10px] font-semibold tracking-wide ${active ? 'bg-cyan-500/20 border-cyan-400 text-cyan-100 agent-node-active' : 'bg-[#121d2e] border-white/10 text-slate-400'}`}>
              <div className="h-2 w-2 mx-auto rounded-full bg-cyan-400 mb-1" />
              {label}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
