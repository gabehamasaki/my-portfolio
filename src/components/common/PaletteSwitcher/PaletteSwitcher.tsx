import { useTranslation } from 'react-i18next';
import { Button } from 'hamasakis-ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from 'hamasakis-ui/dropdown-menu';
import { usePaletteContext } from 'hamasakis-ui/theme-provider';
import { PALETTES, type Palette } from 'hamasakis-ui/theme';

// Swatches show each palette's lamp color, which only exists as a CSS variable while that palette is active.
const PALETTE_INFO: Record<Palette, { label: string; swatch: string }> = {
  galaxy: { label: 'Galaxy', swatch: '#b48cff' },
  office: { label: 'Office', swatch: '#ffc94a' },
  gameboy: { label: 'Game Boy', swatch: '#8bac0f' },
  sakura: { label: 'Sakura', swatch: '#ff8fb8' },
  ember: { label: 'Ember', swatch: '#ff7a3d' },
};

function Swatch({ color, className = 'size-3' }: { color: string; className?: string }) {
  return <span aria-hidden className={`${className} shrink-0 border-2 border-line`} style={{ background: color }} />;
}

export function PaletteSwitcher() {
  const { t } = useTranslation();
  const [palette, choosePalette] = usePaletteContext();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button icon aria-label={`${t('a11y.changePalette')}: ${PALETTE_INFO[palette].label}`} title={t('a11y.changePalette')}>
          <Swatch color="var(--lamp)" className="size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-32">
        {PALETTES.map((option) => (
          <DropdownMenuItem
            key={option}
            onSelect={() => choosePalette(option)}
            className={palette === option ? 'flex items-center gap-2 font-semibold' : 'flex items-center gap-2'}
          >
            <Swatch color={PALETTE_INFO[option].swatch} />
            {PALETTE_INFO[option].label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
