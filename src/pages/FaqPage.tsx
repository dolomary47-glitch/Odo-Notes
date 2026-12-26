import { ReactNode, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { FAQ_GROUPS, FAQ_ITEMS, FaqGroup } from '@/src/data/odoData';
import { RoutePath } from '@/src/config/site';
import { AtmosphereStage } from '@/src/components/layout/AtmosphereStage';

interface FaqPageProps {
  navbar: ReactNode;
  onNavigate: (path: RoutePath | string) => void;
}

export function FaqPage({ navbar, onNavigate }: FaqPageProps) {
  const [group, setGroup] = useState<'All' | FaqGroup>('All');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const visibleItems = group === 'All' ? FAQ_ITEMS : FAQ_ITEMS.filter((i) => i.group === group);

  return (
    <div className="bg-cream pb-24">
      <AtmosphereStage tone="periwinkle" navbar={navbar} notch>
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8 pt-14 pb-16 sm:pt-20 sm:pb-24 text-center space-y-5">
          <div className="inline-flex items-center gap-2 bg-white/85 dark:bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 text-[13px] font-medium text-foreground border border-black/[0.06] dark:border-white/[0.12]">
            Answers, plainly
          </div>
          <h1
            className="mx-auto max-w-3xl font-medium tracking-[-0.03em] leading-[1.04] text-foreground"
            style={{ fontSize: 'clamp(38px, 6.2vw, 72px)' }}
          >
            Frequently asked{' '}
            <span className="font-serif italic font-normal text-[#4D5CE0]">questions</span>.
          </h1>
          <p className="mx-auto max-w-[46ch] text-[16px] sm:text-[18px] leading-[1.6] text-foreground/72">
            Clear, honest answers about how Odo Notes works and keeps your writing safe.
          </p>
        </div>
      </AtmosphereStage>

      <div className="mx-auto max-w-[860px] px-5 sm:px-8 pt-16 sm:pt-20 space-y-10">
        <div
          className="flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Filter questions"
        >
          {(['All', ...FAQ_GROUPS] as const).map((item) => {
            const active = group === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setGroup(item);
                  const first =
                    item === 'All' ? FAQ_ITEMS[0] : FAQ_ITEMS.find((f) => f.group === item);
                  setOpenId(first?.id ?? null);
                }}
                className={`px-4 py-1.5 rounded-full text-[13px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#0B0F1A] dark:bg-white border-transparent text-white dark:text-[#0B0F1A]'
                    : 'bg-card border-border text-muted-foreground hover:text-foreground'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="rounded-3xl border border-border bg-card px-6 sm:px-9 py-2">
          {visibleItems.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={idx < visibleItems.length - 1 ? 'border-b border-border' : ''}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer group"
                >
                  <span className="text-[16.5px] font-medium tracking-tight text-foreground group-hover:text-[#426DF5] transition-colors">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-foreground' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pr-8 text-[15.5px] leading-[1.7] text-muted-foreground max-w-[64ch]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-4 text-[15px] text-muted-foreground">
          <span>Have another question?</span>
          <button
            type="button"
            onClick={() => onNavigate('/beta#feedback')}
            className="inline-flex items-center gap-1.5 font-medium text-foreground hover:text-[#426DF5] transition-colors cursor-pointer"
          >
            <span>Send us a note</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
