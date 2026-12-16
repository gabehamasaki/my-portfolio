import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from 'hamasakis-ui/button';
import { ToggleGroup } from 'hamasakis-ui/toggle';
import type { CollectionViewMode } from '@/hooks/useViewMode';

interface CollectionToolbarProps {
  viewMode: CollectionViewMode;
  onViewModeChange: (mode: CollectionViewMode) => void;
  showPagination?: boolean;
  page?: number;
  totalPages?: number;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
}

export function CollectionToolbar({
  viewMode,
  onViewModeChange,
  showPagination = false,
  page = 0,
  totalPages = 1,
  onPrev,
  onNext,
  hasPrev = false,
  hasNext = false,
}: CollectionToolbarProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      <ToggleGroup
        value={viewMode}
        onValueChange={(mode) => onViewModeChange(mode as CollectionViewMode)}
        options={[
          { value: 'slide', label: t('collection.viewSlide') },
          { value: 'grid', label: t('collection.viewGrid') },
        ]}
      />

      {showPagination && viewMode === 'grid' && totalPages > 1 && (
        <div className="flex items-center gap-1">
          <Button icon onClick={onPrev} disabled={!hasPrev} aria-label={t('collection.prev')}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm tabular-nums text-soft">
            {t('collection.page', { current: page + 1, total: totalPages })}
          </span>
          <Button icon onClick={onNext} disabled={!hasNext} aria-label={t('collection.next')}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
