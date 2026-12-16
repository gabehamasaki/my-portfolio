import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { Accessibility } from 'lucide-react';
import { Button } from 'hamasakis-ui/button';
import { Popover, PopoverContent, PopoverTrigger } from 'hamasakis-ui/popover';
import { Switch } from 'hamasakis-ui/switch';
import { ToggleGroup } from 'hamasakis-ui/toggle';
import { TEXT_SCALES, useAccessibility, type AccessibilityPrefs } from './AccessibilityProvider';

type TogglePref = 'readableFont' | 'highContrast' | 'reduceMotion' | 'underlineLinks';

const TOGGLES: TogglePref[] = ['readableFont', 'highContrast', 'reduceMotion', 'underlineLinks'];

const SCALE_LABELS = ['A', 'A+', 'A++'];

export function AccessibilityMenu() {
  const { t } = useTranslation();
  const { prefs, update, reset } = useAccessibility();

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button icon aria-label={t('a11y.open')} title={t('a11y.open')}>
          <Accessibility className="w-4 h-4" aria-hidden="true" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="flex flex-col gap-4">
        <h2 className="font-display font-semibold">{t('a11y.title')}</h2>

        <fieldset className="flex flex-col gap-1.5">
          <legend className="mb-1.5 text-sm font-semibold">{t('a11y.textSize')}</legend>
          <ToggleGroup
            value={String(prefs.textScale)}
            onValueChange={(value) => update({ textScale: Number(value) as AccessibilityPrefs['textScale'] })}
            options={TEXT_SCALES.map((scale, index) => ({ value: String(scale), label: SCALE_LABELS[index] }))}
          />
        </fieldset>

        <div className="flex flex-col gap-2">
          {TOGGLES.map((key) => (
            <PrefSwitch key={key} label={t(`a11y.${key}`)} checked={prefs[key]} onCheckedChange={(checked) => update({ [key]: checked })} />
          ))}
        </div>

        <Button size="sm" onClick={reset} className="self-start">
          {t('a11y.reset')}
        </Button>
      </PopoverContent>
    </Popover>
  );
}

interface PrefSwitchProps {
  label: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

function PrefSwitch({ label, checked, onCheckedChange }: PrefSwitchProps) {
  const id = useId();
  return (
    <div className="flex items-center justify-between gap-3">
      <label htmlFor={id} className="cursor-pointer text-sm">
        {label}
      </label>
      <Switch id={id} checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  );
}
