import styles from './UIPagination.module.scss';

import { UIButton } from "@shared/ui/ui-button/UIButton.tsx";
import { UIRightIcon } from "@shared/ui/ui-icon/UIRightIcon.tsx";
import { UILeftIcon } from "@shared/ui/ui-icon/UILeftIcon.tsx";
import { DEFAULT_PAGES, VARIANTS_PER_PAGE } from "@shared/api/api.config.ts";
import { getVisiblePages } from "@shared/utils/getVisiblePages.ts";

interface IPropsPagination {
    totalPages: number;
    total: number;
    currentPage: number;
    limit: number;
    onPageChange: (page: number) => void;
    onPrev: () => void;
    onNext: () => void;
    onPerPageChange: (page: number) => void;
}

export const UIPagination: React.FC<IPropsPagination> = ({
    totalPages,
    total,
    currentPage,
    limit,
    onPageChange,
    onPrev,
    onNext,
    onPerPageChange,
}) => {
    const { start, end, pages } = getVisiblePages(
        currentPage, 
        totalPages,
        DEFAULT_PAGES,
    );

    return (
      <section className={styles['pagination-bar']}>

          <div className={styles['pagination-bar__left']}>
              <UIButton
                  icon={<UILeftIcon />}
                  onClick={onPrev}
                  disabled={currentPage <= 1}
              />

              {start > 1 && (
                  <>
                      <UIButton
                          text={1}
                          onClick={() => onPageChange(1)}
                      />
                      {start > 2 && <span className={styles['pagination-ellipsis']}>...</span>}
                  </>
              )}

              {pages.map((page) => (
                  <UIButton
                      key={page}
                      text={page}
                      onClick={() => onPageChange(page)}
                      isActive={currentPage === page}
                  />
              ))}

              {end < totalPages && (
                  <>
                      {end < totalPages - 1 && <span className={styles['pagination-ellipsis']}>...</span>}
                      <UIButton
                          text={totalPages}
                          onClick={() => onPageChange(totalPages)}
                      />
                  </>
              )}

              <UIButton
                  icon={<UIRightIcon />}
                  onClick={onNext}
                  disabled={currentPage >= totalPages}
              />
          </div>

          <div className={styles['pagination-bar__right']}>
              Показать
              <select
                  value={limit}
                  onChange={(e) => onPerPageChange(Number(e.target.value))}
              >
                  {VARIANTS_PER_PAGE.map((item: number) => {
                      return (
                          <option
                              value={item}
                              key={item}
                          >
                              {item}
                          </option>
                      )
                  })}
              </select>
              из {total}
          </div>
      </section>
    );
}