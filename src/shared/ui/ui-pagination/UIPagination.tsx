import styles from './UIPagination.module.scss';

import { DEFAULT_PAGES, VARIANTS_PER_PAGE } from "@shared/api/api.config.ts";
import { getVisiblePages } from "@shared/utils/getVisiblePages.ts";
import { UIButton, UILeftIcon, UIRightIcon } from "@/shared";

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

const UIPagination: React.FC<IPropsPagination> = ({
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
                  onClick={onPrev}
                  disabled={currentPage === 1}
                  icon={<UILeftIcon />}
                  buttonSize={'md'}
                  buttonVariant={'secondary'}
              />

              {start > 1 && (
                  <>
                      <UIButton
                          onClick={() => onPageChange(1)}
                          text={1}
                          buttonSize={'md'}
                          buttonVariant={'secondary'}
                      />
                      {start > 2 && <span className={styles['pagination-ellipsis']}>...</span>}
                  </>
              )}

              {pages.map((page) => (
                  <UIButton
                      key={page}
                      onClick={() => onPageChange(page)}
                      isActive={currentPage === page}
                      text={page}
                      buttonSize={'md'}
                      buttonVariant={'secondary'}
                  />
              ))}

              {end < totalPages && (
                  <>
                      {end < totalPages - 1 && <span className={styles['pagination-ellipsis']}>...</span>}
                      <UIButton
                          onClick={() => onPageChange(totalPages)}
                          text={totalPages - 1}
                          buttonSize={'md'}
                          buttonVariant={'secondary'}
                      />
                  </>
              )}

              <UIButton
                  onClick={onNext}
                  disabled={currentPage >= totalPages}
                  icon={<UIRightIcon />}
                  buttonSize={'md'}
                  buttonVariant={'secondary'}
              />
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

export default UIPagination;