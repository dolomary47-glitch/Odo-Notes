import { TEMPLATES } from '@/src/data/odoData';
import { StaggerGroup, StaggerItem } from '@/src/components/motion/Reveal';

interface TemplateCardsProps {
  compact?: boolean;
}

export function TemplateCards({ compact = false }: TemplateCardsProps) {
  return (
    <StaggerGroup
      className={
        compact
          ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'
          : 'flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2 md:pb-0'
      }
    >
      {TEMPLATES.map((tpl) => (
        <StaggerItem
          key={tpl.id}
          className={compact ? '' : 'min-w-[260px] sm:min-w-[280px] md:min-w-0 snap-start'}
        >
          <div className="h-full rounded-2xl border border-border bg-card p-6 flex flex-col justify-between gap-4 transition-colors duration-200 hover:border-[#426DF5]/40">
            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: tpl.accent }}
                  aria-hidden="true"
                />
                <h3 className="text-[16px] font-semibold tracking-tight text-foreground">
                  {tpl.name}
                </h3>
              </div>
              <p className="text-[14.5px] leading-[1.6] text-muted-foreground">
                {tpl.description}
              </p>
            </div>
          </div>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}
