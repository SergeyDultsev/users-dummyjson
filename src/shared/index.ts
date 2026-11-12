/*
* UI
*/
export { default as UIButton } from "@/shared/ui/ui-button/UIButton.tsx";
export { default as UIInput } from "@/shared/ui/ui-input/UIInput.tsx";
export { default as UILoader } from "@/shared/ui/ui-loader/UILoader.tsx";
export { default as UIPagination } from "@/shared/ui/ui-pagination/UIPagination.tsx";

/*
* Icon
*/
export { default as UIFilterIcon } from "@/shared/ui/ui-icon/UIFilterIcon.tsx";
export { default as UILeftIcon } from "@/shared/ui/ui-icon/UILeftIcon.tsx";
export { default as UIRightIcon } from "@/shared/ui/ui-icon/UIRightIcon.tsx";
export { default as UIUpIcon } from "@/shared/ui/ui-icon/UIUpIcon.tsx";
export { default as UIDownIcon } from "@/shared/ui/ui-icon/UIDownIcon.tsx";
export { default as UISortIcon } from "@/shared/ui/ui-icon/UISortIcon.tsx";

/*
* configs
*/
export { DEFAULT_PAGES } from '@/shared/api/api.config.ts';
export { START_PAGE } from '@/shared/api/api.config.ts';
export { DEFAULT_PER_PAGE } from '@/shared/api/api.config.ts';
export { VARIANTS_PER_PAGE } from '@/shared/api/api.config.ts';

/*
* hooks
*/
export { useModal } from "@shared/hooks/useModal";
export { usePagination } from "@shared/hooks/usePagination";
export { useResizeColumns } from "@shared/hooks/useResizeColumns";
export { useDebounce } from "@shared/hooks/useDebounce";

/*
* utils
*/
export { getVisiblePages } from "@shared/utils/getVisiblePages.ts";