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
              <button
                  className={styles['pagination-bar__button']}
                  onClick={onPrev}
                  disabled={currentPage === 1}
              >
                  <UILeftIcon />
              </button>

              {start > 1 && (
                  <>
                      <button
                          className={styles['pagination-bar__button']}
                          onClick={() => onPageChange(1)}
                      >
                          1
                      </button>
                      {start > 2 && <span className={styles['pagination-ellipsis']}>...</span>}
                  </>
              )}

              {pages.map((page) => (
                  <button
                      key={page}
                      className={currentPage === page ? styles['pagination-bar__button__active'] : styles['pagination-bar__button']}
                      onClick={() => onPageChange(page)}
                  >
                      {page}
                  </button>
              ))}

              {end < totalPages && (
                  <>
                      {end < totalPages - 1 && <span className={styles['pagination-ellipsis']}>...</span>}
                      <button
                          className={styles['pagination-bar__button']}
                          onClick={() => onPageChange(totalPages)}
                      >
                          {totalPages}
                      </button>
                  </>
              )}

              <button
                  className={styles['pagination-bar__button']}
                  onClick={onNext}
                  disabled={currentPage >= totalPages}
              >
                  <UIRightIcon />
              </button>
          </div>

          <div className={styles['pagination-bar__right']}>
              Показать
              <div
                  className={styles['select-wrapper']}
              >
                  <select
                      className={styles['custom-select']}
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
              </div>
              из {total}
          </div>
      </section>
    );
}