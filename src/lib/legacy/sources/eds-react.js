/**
 * lib/legacy/sources/ · eds-react 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 eds-react，正文已在扫描阶段完成脱敏。
 * 共 62 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "ModalWrapper",
    "label": "ModalWrapper",
    "dir": "examples/src/components/ModalWrapper.tsx",
    "file": "examples/src/components/ModalWrapper.tsx",
    "lang": "tsx",
    "lines": 22,
    "code": "import React, { useState } from 'react';\nimport { ActionButton, Modal } from '@internal-ux/eds-react';\n\nconst ModalWrapper = () => {\n  const [modalOpen, setModalOpen] = useState(false);\n  return (\n    <>\n      <ActionButton\n        theme=\"primary\"\n        onClick={() => {\n          setModalOpen(true);\n        }}\n      >\n        Open Modal\n      </ActionButton>\n      <Modal isOpened={modalOpen} onClose={() => setModalOpen(false)} heading=\"Modal Title\" />\n    </>\n  );\n};\n\nexport default ModalWrapper;\n"
  },
  {
    "name": "MultiStepWizardWrapper",
    "label": "MultiStepWizardWrapper",
    "dir": "examples/src/components/MultiStepWizardWrapper.tsx",
    "file": "examples/src/components/MultiStepWizardWrapper.tsx",
    "lang": "tsx",
    "lines": 36,
    "code": "import React, { useState } from 'react';\nimport { MultiStepWizardProps, StepProps } from '@internal-ux/eds-react/src/components/MultiStepWizard';\nimport { MultiStepWizard } from '@internal-ux/eds-react';\nimport { multistepWizardSteps } from '../componentsDataProps';\n\nconst MultiStepWizardWrapper = ({\n  type,\n  isCompleted,\n  isHorizontal,\n  isLabels,\n  isSecondaryLabels,\n  className,\n}: Pick<\n  MultiStepWizardProps,\n  'type' | 'isCompleted' | 'isHorizontal' | 'isLabels' | 'isSecondaryLabels' | 'className'\n>) => {\n  const [openedStep, setOpenedStep] = useState<StepProps | undefined>(multistepWizardSteps[0]);\n\n  return (\n    <MultiStepWizard\n      className={className}\n      steps={multistepWizardSteps}\n      currentStep={multistepWizardSteps[1]}\n      openedStep={openedStep}\n      isCompleted={isCompleted}\n      isHorizontal={isHorizontal}\n      isLabels={isLabels}\n      isSecondaryLabels={isSecondaryLabels}\n      type={type}\n      onOpenStep={(step) => setOpenedStep(step === openedStep ? undefined : step)}\n    />\n  );\n};\n\nexport default MultiStepWizardWrapper;\n"
  },
  {
    "name": "ShowCard",
    "label": "ShowCard",
    "dir": "examples/src/components/ShowCard.tsx",
    "file": "examples/src/components/ShowCard.tsx",
    "lang": "tsx",
    "lines": 13,
    "code": "import React, { ReactElement } from 'react';\nimport cx from 'classnames';\nconst ShowCard = ({ title, children, className }: { title: string; children: ReactElement; className?: string }) => {\n  return (\n    <div className={cx('box u-p- u-m- u--1/1 flex flex--col flex--middle', className)}>\n      <h3>{title}</h3>\n      {children}\n    </div>\n  );\n};\n\nexport default ShowCard;\n"
  },
  {
    "name": "Accordion",
    "label": "Accordion",
    "dir": "src/components/Accordion/Accordion.tsx",
    "file": "src/components/Accordion/Accordion.tsx",
    "lang": "tsx",
    "lines": 37,
    "code": "import { CustomElementProps, CustomElement } from '../../hooks/useCustomElement';\nimport createCustomElementWrap from '../../hooks/createCustomElementWrap';\n\nimport { IconProps } from '../Icon';\n\nexport interface AccordionProps extends CustomElementProps {\n  caretsOnRight?: boolean;\n  filledHeaders?: boolean;\n  iconsOnRight?: boolean;\n  multiple?: boolean;\n\n  onOpen?: () => void;\n  onClose?: () => void;\n}\n\nexport interface AccordionItemProps extends CustomElementProps {\n  additionalText?: string;\n  badgeCount?: number;\n  headerIcon?: boolean;\n  headingText?: string;\n  icon?: IconProps;\n  isPreload?: boolean;\n  opened?: boolean;\n  panelPadding?: 'all' | 'horizontal-only' | 'vertical-only' | 'none';\n  secondaryHeadingText?: string;\n  uniqueId?: string;\n}\n\nexport type AccordionCustomElement = CustomElement<AccordionProps>;\nexport type HTMLAccordionItemElement = CustomElement<AccordionItemProps>;\n\nexport const AccordionItem = createCustomElementWrap<AccordionItemProps>('eds-accordion-item');\n\nconst Accordion = createCustomElementWrap<AccordionProps>('eds-accordion');\n\nexport default Accordion;\n"
  },
  {
    "name": "ActionButton",
    "label": "ActionButton",
    "dir": "src/components/ActionButton/ActionButton.tsx",
    "file": "src/components/ActionButton/ActionButton.tsx",
    "lang": "tsx",
    "lines": 73,
    "code": "import React from 'react';\nimport cx from 'classnames';\n\nimport { ButtonProps } from './types';\nimport AutoIcon from '../Icon/AutoIcon';\nimport './ActionButton.scss';\n\nexport type ActionButtonTheme =\n  | 'neutral'\n  | 'neutral-inverse'\n  | 'alt-primary'\n  | 'primary'\n  | 'secondary'\n  | 'tertiary'\n  | 'alt-tertiary'\n  | 'no-border'\n  | 'icon-transparent'\n  | 'icon'\n  | 'dark'\n  | 'dark-secondary'\n  | 'dark-skinny'\n  | 'floating'\n  | 'accept'\n  | 'reject';\n\nexport interface ActionButtonProps extends ButtonProps {\n  type?: 'button' | 'reset' | 'submit';\n  onClick?: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;\n}\n\nexport type ActionButtonCustomElement = HTMLButtonElement;\n\nconst ActionButton = React.forwardRef<HTMLButtonElement, ActionButtonProps>(\n  (\n    {\n      type = 'button',\n      icon,\n      isDisabled = false,\n      className,\n      theme,\n      style,\n      children,\n      onClick,\n      ...props\n    }: ActionButtonProps,\n    ref\n  ) => {\n    const themeList = Array.isArray(theme) ? theme : [theme];\n\n    return (\n      <button\n        ref={ref}\n        type={type}\n        disabled={isDisabled}\n        className={cx('button', ...themeList.map((val) => val && `button--${val}`), className)}\n        style={style}\n        onClick={onClick}\n        {...props}\n      >\n        <AutoIcon"
  },
  {
    "name": "ActionButtonLink",
    "label": "ActionButtonLink",
    "dir": "src/components/ActionButton/ActionButtonLink.tsx",
    "file": "src/components/ActionButton/ActionButtonLink.tsx",
    "lang": "tsx",
    "lines": 43,
    "code": "import React from 'react';\nimport cx from 'classnames';\n\nimport { ButtonProps } from './types';\nimport './ActionButtonLink.scss';\nimport AutoIcon from '../Icon/AutoIcon';\n\nexport interface ActionButtonLinkProps extends ButtonProps {\n  href?: string;\n  target?: string;\n  rel?: string;\n}\n\nexport type ActionButtonLinkCustomElement = HTMLAnchorElement;\n\nconst ActionButtonLink = React.forwardRef<HTMLAnchorElement, ActionButtonLinkProps>(\n  ({ href, target, rel, icon, className, theme, style, children, ...props }: ActionButtonLinkProps, ref) => {\n    const themeList = Array.isArray(theme) ? theme : [theme];\n\n    return (\n      <a\n        ref={ref}\n        className={cx('button', 'button-link', ...themeList.map((val) => val && `button--${val}`), className)}\n        style={style}\n        href={href}\n        target={target}\n        rel={rel}\n        {...props}\n      >\n        <AutoIcon\n          icon={icon}\n          className={cx('button__icon button__icon--color', {\n            'u-mr---': !!children,\n          })}\n        />\n        {children}\n      </a>\n    );\n  }\n);\n\nexport default ActionButtonLink;\n"
  },
  {
    "name": "Badge",
    "label": "Badge",
    "dir": "src/components/Badge/Badge.tsx",
    "file": "src/components/Badge/Badge.tsx",
    "lang": "tsx",
    "lines": 23,
    "code": "import React from 'react';\nimport cx from 'classnames';\n\nimport './Badge.scss';\n\nexport interface BadgeProps {\n  size?: 'small' | 'medium' | 'large';\n  label?: string;\n  id?: string;\n  className?: string;\n  children?: React.ReactNode;\n}\n\nconst Badge: React.FC<BadgeProps> = ({ className, children, ...props }: BadgeProps) => {\n  return (\n    <div className={cx('badge', className)} {...props}>\n      {children}\n    </div>\n  );\n};\n\nexport default Badge;\n"
  },
  {
    "name": "Breadcrumb",
    "label": "Breadcrumb",
    "dir": "src/components/Breadcrumb/Breadcrumb.tsx",
    "file": "src/components/Breadcrumb/Breadcrumb.tsx",
    "lang": "tsx",
    "lines": 55,
    "code": "import React from 'react';\nimport AutoIcon from '../Icon/AutoIcon';\nimport './Breadcrumb.scss';\n\nexport type NavigationItems = {\n  name: string;\n  href?: string;\n};\n\nexport type BreadcrumbProps = {\n  items: NavigationItems[];\n  useAnchor?: boolean;\n};\n\nconst Breadcrumb = React.forwardRef(({ items, useAnchor }: BreadcrumbProps, ref: React.Ref<HTMLElement>) => {\n  return (\n    <nav role=\"navigation\" aria-label=\"Breadcrumb\" className=\"breadcrumb\" ref={ref}>\n      <ol className=\"flex list--none text-14 u-p0 u-m0\">\n        {items.map((item, i) => {\n          const key = [item.name, i].join('-');\n          const last = i === items.length - 1;\n          const arias: Record<string, string> = last ? { 'aria-current': 'page' } : {};\n\n          const button = useAnchor ? (\n            <a href={item.href} className=\"breadcrumb__action\" {...arias}>\n              {item.name}\n            </a>\n          ) : (\n            <button type=\"button\" className=\"breadcrumb__action u-p0\" {...arias}>\n              {item.name}\n            </button>\n          );\n\n          if (!last) {\n            return (\n              <li className=\"flex flex--middle\" key={key}>\n                {button}\n                <AutoIcon icon={{ name: 'caret-right', size: 16 }} className=\"breadcrumb__icon u-ml---- u-mr----\" />\n              </li>\n            );\n          }\n\n          return (\n            <li className=\"flex flex--middle\" key={key}>\n              {button}\n            </li>\n          );\n        })}\n      </ol>\n    </nav>\n  );\n});\n\nexport default Breadcrumb;\n"
  },
  {
    "name": "ButtonGroup",
    "label": "ButtonGroup",
    "dir": "src/components/ButtonGroup/ButtonGroup.tsx",
    "file": "src/components/ButtonGroup/ButtonGroup.tsx",
    "lang": "tsx",
    "lines": 95,
    "code": "import React from 'react';\nimport cx from 'classnames';\nimport uniqid from 'uniqid';\nimport { IconProps, StaticIconProps } from '../Icon';\nimport { CustomElementProps } from '../../hooks/useCustomElement';\nimport AutoIcon from '../Icon/AutoIcon';\n\nexport type ButtonItem = {\n  id?: string;\n  value?: string;\n  text?: string;\n  disabled?: boolean;\n  icon?: IconProps | StaticIconProps;\n  onClick?: (event: React.MouseEvent<HTMLInputElement, MouseEvent>) => void;\n};\n\nexport interface ButtonGroupProps extends CustomElementProps {\n  items: ButtonItem[];\n  value?: string[];\n  name?: string;\n  orientation?: 'horizontal' | 'vertical';\n  buttonColor?: boolean;\n  isMultiSelect?: boolean;\n  onChange?: (value: string[]) => void;\n}\n\nconst ButtonGroup = React.forwardRef(\n  (\n    {\n      items,\n      orientation = 'horizontal',\n      buttonColor,\n      isMultiSelect,\n      name,\n      value,\n      onChange,\n      ...props\n    }: ButtonGroupProps,\n    ref: React.Ref<HTMLDivElement>\n  ) => {\n    const handleClickItem = (event: React.MouseEvent<HTMLInputElement, MouseEvent>, item: ButtonItem) => {\n      if (item.onClick) {\n        item.onClick(event);\n      }\n      if (value && item.value && onChange) {\n        if (!value?.includes(item.value)) {\n          if (isMultiSelect) {\n            onChange([...value, item.value]);\n          } else {\n            onChange([item.value]);\n          }\n        } else {\n          onChange(value.filter((el) => el !== item.value));\n        }\n      }\n    };\n\n    return (\n      <div\n        ref={ref}"
  },
  {
    "name": "Datagrid",
    "label": "Datagrid",
    "dir": "src/components/Datagrid/Datagrid.tsx",
    "file": "src/components/Datagrid/Datagrid.tsx",
    "lang": "tsx",
    "lines": 228,
    "code": "import {\n  ColumnOption as DatagridColumnOptions,\n  RowCountOption as DatagridRowCountOption,\n  Messages,\n  DatagridRowRendered,\n} from '@internal-ux/eds-datagrid/model/datagrid_models';\n\nimport { CustomElementProps, CustomElement, SlotElement } from '../../hooks/useCustomElement';\nimport createCustomElementWrap from '../../hooks/createCustomElementWrap';\nimport { CustomCell, ExpandRow } from './DatagridSlots';\n\nexport type DatagridRowData = Record<string, unknown>;\n\nexport type DatagridColumn = DatagridColumnOptions;\n\nexport type DatagridRow<T extends Record<string, unknown> = DatagridRowData> = T & {\n  expand?: boolean;\n  isExpanded?: boolean;\n};\n\nexport type TableColumnProp = string | number;\n\nexport type SortDirection = 'asc' | 'desc';\n\nexport interface DatagridSort {\n  prop: TableColumnProp;\n  dir: SortDirection;\n}\n\nexport interface RowDetail<T extends Record<string, unknown> = DatagridRowData> {\n  rowIndex: number;\n  row: DatagridRow<T>;\n}\n\nexport type PageChangedEvent = CustomEvent<{\n  count: number;\n  limit: number;\n  offset: number;\n  pageSize: number;\n}>;\n\nexport type RowCollapsedEvent = CustomEvent<RowDetail>;\n\nexport type RowExpandedEvent = CustomEvent<RowDetail>;\n\nexport type TreeCollapsedEvent = CustomEvent<RowDetail>;\n\nexport type TreeExpandedEvent = CustomEvent<RowDetail>;\n\nexport type CellChangedEvent<T extends Record<string, unknown> = DatagridRowData> = CustomEvent<{\n  oldValue: DatagridRow<T>;\n  newValue: DatagridRow<T>;\n  rowIndex: number;\n  colName: string;\n}>;\n\n// The nested property is useless so a better fix would be to change this on EDS side.\nexport type RowCountChangedEvent = CustomEvent<{ selectedRowsPerPage: DatagridRowCountOption }>;\n\nexport type CellClickedEvent = CustomEvent<{"
  },
  {
    "name": "DatagridSlots",
    "label": "DatagridSlots",
    "dir": "src/components/Datagrid/DatagridSlots.tsx",
    "file": "src/components/Datagrid/DatagridSlots.tsx",
    "lang": "tsx",
    "lines": 34,
    "code": "import React from 'react';\nimport { CustomElementProps, SlotElement } from '../../hooks/useCustomElement';\n\nexport interface CustomCellProps extends CustomElementProps {\n  name: string;\n  index: number;\n}\n\n// TODO: Component to enhance when TS will allow to read columns name through DatagridColumn[] in order to infer them for autocompletion\nexport const CustomCell = ({ name, index, children }: CustomCellProps) => {\n  return (\n    <>\n      {React.Children.map(children as SlotElement[], (child) => {\n        if (typeof child === 'string') {\n          return <div slot={`${name}-${index}`}>{child}</div>;\n        }\n        return { ...child, props: { ...child.props, slot: `${name}-${index}` } as CustomElementProps };\n      })}\n    </>\n  );\n};\n\nexport type ExpandRowProps = Omit<CustomCellProps, 'name'>;\n\nexport const ExpandRow = ({ index, children }: ExpandRowProps) => {\n  return (\n    <>\n      {React.Children.map(children as SlotElement[], (child) => {\n        return { ...child, props: { ...child.props, slot: `expand-row-${index}` } as CustomElementProps };\n      })}\n    </>\n  );\n};\n"
  },
  {
    "name": "DatePicker",
    "label": "DatePicker",
    "dir": "src/components/DatePicker/DatePicker.tsx",
    "file": "src/components/DatePicker/DatePicker.tsx",
    "lang": "tsx",
    "lines": 43,
    "code": "import { Moment } from 'moment';\n\nimport { CustomElementProps, CustomElement } from '../../hooks/useCustomElement';\nimport createCustomElementWrap from '../../hooks/createCustomElementWrap';\n\nexport type DateChangedEvent = CustomEvent<{ DateTime: Moment; formattedValue: string }>;\n\nexport type BlurEvent = CustomEvent<{ DateTime: Moment; formattedValue: string }>;\n\nexport type ErrorEvent = CustomEvent<{ code: string; message: string; [key: string]: unknown }>;\n\nexport interface DatePickerProps extends CustomElementProps {\n  filterFn?: (date: Moment) => boolean;\n  format?: string;\n  hideOtherMonths?: boolean;\n  isAutoWidth?: boolean;\n  isCurrentDate?: boolean;\n  isDisabled?: boolean;\n  isError?: boolean;\n  locale?: string;\n  max?: Moment;\n  min?: Moment;\n  placeholder?: string;\n  selectedDate?: Moment;\n  startAt?: Moment;\n  width?: number;\n\n  onBlur?: (detail: BlurEvent['detail'], event: BlurEvent) => void;\n  onClose?: () => void;\n  onDateChanged?: (detail: DateChangedEvent['detail'], event: DateChangedEvent) => void;\n  onError?: (detail: ErrorEvent['detail'], event: ErrorEvent) => void;\n  onOpen?: () => void;\n}\n\nexport type DatePickerCustomElement = CustomElement<\n  DatePickerProps,\n  'onError' | 'onOpen' | 'onClose' | 'onDateChanged'\n>;\n\nconst DatePicker = createCustomElementWrap<DatePickerProps>('eds-date-picker', {});\n\nexport default DatePicker;\n"
  },
  {
    "name": "DateRange",
    "label": "DateRange",
    "dir": "src/components/DateRange/DateRange.tsx",
    "file": "src/components/DateRange/DateRange.tsx",
    "lang": "tsx",
    "lines": 41,
    "code": "import { Moment } from 'moment';\n\nimport createCustomElementWrap from '../../hooks/createCustomElementWrap';\n\nimport { DatePickerProps } from '../DatePicker';\n\nexport type DateChangedEvent = CustomEvent<{ startDateTime?: Moment; endDateTime?: Moment }>;\n\nexport type BlurEvent = CustomEvent<{ startDateTime?: Moment; endDateTime?: Moment }>;\n\nexport type OpenEvent = CustomEvent<{ pickerOpened: 'start' | 'end' }>;\n\nexport type CloseEvent = CustomEvent<{ pickerOpened: 'start' | 'end' }>;\n\n/** Specifics Date Range props */\nexport interface DateRangeProps extends Omit<DatePickerProps, 'onOpen' | 'onClose' | 'onDateChanged' | 'onBlur'> {\n  startDateStartAt?: Moment;\n  endDateStartAt?: Moment;\n  selectedDateRange?: { startDate?: Moment; endDate?: Moment };\n  startDateLabel?: string;\n  endDateLabel?: string;\n  isStartDateError?: boolean;\n  isEndDateError?: boolean;\n  isRangeRequired?: boolean;\n\n  onBlur?: (detail: BlurEvent['detail'], event: BlurEvent) => void;\n  onClose?: (detail: CloseEvent['detail'], event: CloseEvent) => void;\n  onDateChanged?: (detail: DateChangedEvent['detail'], event: DateChangedEvent) => void;\n  onOpen?: (detail: OpenEvent['detail'], event: OpenEvent) => void;\n}\n\nconst DateRange = createCustomElementWrap<DateRangeProps>(\n  'eds-date-picker',\n  {},\n  {\n    isInRangeMode: true, // By default, the Date Range have this prop set to true\n  }\n);\n\nexport default DateRange;\n"
  },
  {
    "name": "FileUpload",
    "label": "文件管理",
    "dir": "src/components/FileUpload/FileUpload.tsx",
    "file": "src/components/FileUpload/FileUpload.tsx",
    "lang": "tsx",
    "lines": 21,
    "code": "import { CustomElementProps, CustomElement } from '../../hooks/useCustomElement';\nimport createCustomElementWrap from '../../hooks/createCustomElementWrap';\n\nexport type CancelEvent = CustomEvent<{ nativeElement: { value: string } }>;\n\nexport type UploadChangeEvent = CustomEvent<string>;\n\nexport interface FileUploadProps extends CustomElementProps {\n  buttonText: string;\n  isDisabled?: boolean;\n  placeholder?: string;\n  onCancel?: (detail: CancelEvent['detail'], event: CancelEvent) => void;\n  onChange?: (filename: UploadChangeEvent['detail'], event: UploadChangeEvent) => void;\n}\n\nexport type FileUploadCustomElement = CustomElement<FileUploadProps, 'onCancel' | 'onChange'>;\n\nconst FileUpload = createCustomElementWrap<FileUploadProps>('eds-file-upload');\n\nexport default FileUpload;\n"
  },
  {
    "name": "Filter",
    "label": "Filter",
    "dir": "src/components/Filter/Filter.tsx",
    "file": "src/components/Filter/Filter.tsx",
    "lang": "tsx",
    "lines": 31,
    "code": "import { CustomElementProps, CustomElement } from '../../hooks/useCustomElement';\nimport createCustomElementWrap from '../../hooks/createCustomElementWrap';\n\nimport { IconProps } from '../Icon';\n\nexport interface FilterItem {\n  label: string;\n  value?: string;\n}\n\nexport type ValueChangedEvent = CustomEvent<FilterItem | FilterItem[]>;\n\nexport interface FilterProps extends CustomElementProps {\n  clearOptionText?: string;\n  currentValue?: string | FilterItem[];\n  dropdownPanelMaxWidthPercent?: number;\n  isDarkTheme?: boolean;\n  items?: Array<FilterItem>;\n  labelIcon?: IconProps;\n  placeholder?: string;\n  type: 'type-in' | 'select' | 'multi-select' | 'type-in-select';\n  // Is Array of FilterItem with Multi-select mode\n  onValueChanged?: (detail: ValueChangedEvent['detail'], event: ValueChangedEvent) => void;\n}\n\nexport type FilterCustomElement = CustomElement<FilterProps>;\n\nconst Filter = createCustomElementWrap<FilterProps>('eds-filter');\n\nexport default Filter;\n"
  },
  {
    "name": "FilterTag",
    "label": "FilterTag",
    "dir": "src/components/FilterTag/FilterTag.tsx",
    "file": "src/components/FilterTag/FilterTag.tsx",
    "lang": "tsx",
    "lines": 46,
    "code": "import React from 'react';\n\nimport { CustomElementProps, CustomElement, SlotElement } from '../../hooks/useCustomElement';\nimport createCustomElementWrap from '../../hooks/createCustomElementWrap';\n\nexport type CloseEvent = CustomEvent<React.MouseEvent<HTMLButtonElement>>;\n\nexport type SelectedEvent = CustomEvent;\n\nexport interface FilterTagProps extends CustomElementProps {\n  color?: 'outline' | 'fill';\n  filterTagText?: string;\n  isRemovable?: boolean;\n  isSelected?: boolean;\n  type?:\n    | 'high-severity'\n    | 'high-severity-alt'\n    | 'moderate-severity'\n    | 'moderate-severity-alt'\n    | 'low-severity'\n    | 'low-severity-alt-a'\n    | 'success'\n    | 'info-option-1'\n    | 'info-option-2'\n    | 'info-option-3'\n    | 'info-option-4'\n    | 'info-option-5'\n    | 'info-option-6'\n    | 'info-option-7'\n    | 'info-option-8'\n    | 'info-option-9'\n    | 'info-option-10'\n    | 'info-option-11';\n  filterTagLabelsSlot?: SlotElement;\n\n  onClose?: (detail: CloseEvent['detail'], event: CloseEvent) => void;\n  // TODO: Commerce theme only, add in stories once it is available in EDS React\n  onFilterTagSelected?: (detail: SelectedEvent['detail'], event: SelectedEvent) => void;\n}\n\nexport type FilterTagCustomElement = CustomElement<FilterTagProps, 'onClose'>;\n\nconst FilterTag = createCustomElementWrap<FilterTagProps>('eds-filter-tag');\n\nexport default FilterTag;\n"
  },
  {
    "name": "Footer",
    "label": "Footer",
    "dir": "src/components/Footer/Footer.tsx",
    "file": "src/components/Footer/Footer.tsx",
    "lang": "tsx",
    "lines": 33,
    "code": "import { CustomElementProps, CustomElement } from '../../hooks/useCustomElement';\nimport createCustomElementWrap from '../../hooks/createCustomElementWrap';\n\nexport interface NavigationItem {\n  name: string;\n  url: string;\n}\n\nexport interface NavigationItemWithChildren extends NavigationItem {\n  children?: NavigationItem[];\n}\n\nexport interface StatusItem {\n  name: string;\n  content: string;\n}\n\nexport interface FooterProps extends CustomElementProps {\n  horizontalMobile?: boolean;\n  middleUtility?: NavigationItem[];\n  name?: string;\n  preventRedirection?: boolean;\n  navigation?: NavigationItemWithChildren[];\n  status?: StatusItem[];\n  utility?: NavigationItem[];\n  onLinkClicked?: (item: NavigationItem) => void;\n}\n\nexport type FooterCustomElement = CustomElement<FooterProps>;\n\nconst Footer = createCustomElementWrap<FooterProps>('eds-footer');\nexport default Footer;\n"
  },
  {
    "name": "AutoIcon",
    "label": "AutoIcon",
    "dir": "src/components/Icon/AutoIcon.tsx",
    "file": "src/components/Icon/AutoIcon.tsx",
    "lang": "tsx",
    "lines": 25,
    "code": "import React, { HTMLAttributes } from 'react';\nimport Icon, { StaticIconProps, IconProps, StaticIcon } from '.';\n\nexport type AutoIconType = IconProps | StaticIconProps;\n\nexport interface AutoIconProps extends HTMLAttributes<HTMLSpanElement> {\n  icon?: AutoIconType;\n}\n\nconst isEDSIcon = (icon: IconProps | StaticIconProps): icon is IconProps => {\n  return Object.prototype.hasOwnProperty.call(icon, 'filename');\n};\n\nconst AutoIcon: React.FC<AutoIconProps> = ({ icon, className, ...props }: AutoIconProps) => {\n  if (!icon) return null;\n\n  return isEDSIcon(icon) ? (\n    <Icon {...icon} {...props} loadMethod=\"name\" className={className} />\n  ) : (\n    <StaticIcon {...icon} {...props} className={className} />\n  );\n};\n\nexport default AutoIcon;\n"
  },
  {
    "name": "Icon",
    "label": "Icon",
    "dir": "src/components/Icon/Icon.tsx",
    "file": "src/components/Icon/Icon.tsx",
    "lang": "tsx",
    "lines": 35,
    "code": "import { CustomElementProps, CustomElement } from '../../hooks/useCustomElement';\nimport createCustomElementWrap from '../../hooks/createCustomElementWrap';\n\nimport { IconFilename } from './types';\n\nexport type ClickedEvent = CustomEvent<string>;\n\nexport interface IconProps extends CustomElementProps {\n  applyCss?: boolean;\n  baseSvgPath?: string;\n  filename?: IconFilename;\n  isAnimated?: boolean;\n  isDarkTheme?: boolean;\n  loadMethod?: 'src' | 'name' | 'string';\n  name?: string;\n  src?: string;\n  stretch?: boolean;\n  svgString?: string;\n  svgStyle?: {\n    'width.px'?: number;\n    'height.px'?: number;\n    fill?: string;\n    [key: string]: string | number | undefined;\n  };\n  title?: string;\n\n  onClicked?: (name: ClickedEvent['detail'], event: ClickedEvent) => void;\n}\n\nexport type IconCustomElement = CustomElement<IconProps, 'onClicked'>;\n\nconst Icon = createCustomElementWrap<IconProps>('eds-icon');\n\nexport default Icon;\n"
  },
  {
    "name": "StaticIcon",
    "label": "StaticIcon",
    "dir": "src/components/Icon/StaticIcon.tsx",
    "file": "src/components/Icon/StaticIcon.tsx",
    "lang": "tsx",
    "lines": 21,
    "code": "import React, { HTMLAttributes } from 'react';\n\nimport cx from 'classnames';\n\nimport { IconName, IconSize } from './types';\n\nimport './Icon.scss';\n\nexport interface StaticIconProps extends HTMLAttributes<HTMLSpanElement> {\n  name: IconName;\n  size?: IconSize;\n}\n\nconst StaticIcon = ({ name, size = 16, className, ...rest }: StaticIconProps) => {\n  const iconName = `eds-ico-${name}-${size}`;\n\n  return <i className={cx(iconName, className)} {...rest} />;\n};\n\nexport default StaticIcon;\n"
  },
  {
    "name": "IconNotificationBadge",
    "label": "IconNotificationBadge",
    "dir": "src/components/IconNotificationBadge/IconNotificationBadge.tsx",
    "file": "src/components/IconNotificationBadge/IconNotificationBadge.tsx",
    "lang": "tsx",
    "lines": 73,
    "code": "import cx from 'classnames';\nimport React from 'react';\nimport { StaticIcon, IconSize, IconName } from '../Icon';\nimport Badge, { BadgeProps } from '../Badge';\n\nexport interface IconNotificationProps extends BadgeProps {\n  badgeStyle?: 'square' | 'flag';\n  icon: IconName;\n  color?:\n    | 'info-1'\n    | 'info-1-alt'\n    | 'info-2'\n    | 'info-2-alt'\n    | 'info-3'\n    | 'info-3-alt'\n    | 'info-4'\n    | 'info-4-alt'\n    | 'info-5'\n    | 'info-5-alt'\n    | 'info-6'\n    | 'info-6-alt'\n    | 'info-7'\n    | 'info-7-alt'\n    | 'info-8'\n    | 'info-8-alt'\n    | 'info-9'\n    | 'info-9-alt'\n    | 'info-10'\n    | 'info-10-alt'\n    | 'info-11'\n    | 'info-11-alt'\n    | 'info-12'\n    | 'info-12-alt'\n    | 'severity-high'\n    | 'severity-high-alt'\n    | 'severity-low'\n    | 'severity-low-alt-a'\n    | 'severity-low-alt-b'\n    | 'severity-moderate'\n    | 'severity-moderate-alt-a'\n    | 'severity-moderate-alt-b'\n    | 'success';\n  iconType?: 'check' | 'error' | 'alert';\n}\n\nconst sizes = {\n  small: 16,\n  medium: 24,\n  large: 32,\n};\n\nconst IconNotificationBadge: React.FC<IconNotificationProps> = ({\n  icon,\n  label,\n  size = 'large',\n}: IconNotificationProps) => {\n  return (\n    <Badge\n      className={cx('badge--notification', {\n        'badge--small': size === 'small',"
  },
  {
    "name": "InformationalBadge",
    "label": "表单",
    "dir": "src/components/InformationalBadge/InformationalBadge.tsx",
    "file": "src/components/InformationalBadge/InformationalBadge.tsx",
    "lang": "tsx",
    "lines": 95,
    "code": "import cx from 'classnames';\nimport React from 'react';\n\nimport { StaticIcon } from '../Icon';\nimport Badge, { BadgeProps } from '../Badge';\n\nexport interface InformationalProps extends BadgeProps {\n  badgeStyle?: 'square' | 'flag';\n  color?:\n    | ''\n    | 'info-1'\n    | 'info-1-alt'\n    | 'info-2'\n    | 'info-2-alt'\n    | 'info-3'\n    | 'info-3-alt'\n    | 'info-4'\n    | 'info-4-alt'\n    | 'info-5'\n    | 'info-5-alt'\n    | 'info-6'\n    | 'info-6-alt'\n    | 'severity-high'\n    | 'severity-high-alt'\n    | 'severity-low'\n    | 'severity-low-alt-a'\n    | 'severity-low-alt-b'\n    | 'severity-moderate'\n    | 'severity-moderate-alt-a'\n    | 'severity-moderate-alt-b'\n    | 'success';\n  iconType?: 'check' | 'error' | 'alert';\n  iconColor?: string;\n}\n\nconst InformationalBadge: React.FC<InformationalProps> = ({\n  label,\n  size = 'small',\n  badgeStyle,\n  color,\n  iconType,\n  iconColor,\n}: InformationalProps) => {\n  const iconSize = {\n    'height.px': size === 'small' ? 12 : 16,\n    'width.px': size === 'small' ? 12 : 16,\n  };\n\n  return (\n    <Badge\n      className={cx(\n        'text-14',\n        {\n          'badge--small': size === 'small',\n          'badge--medium': size === 'medium',\n          'badge--large': size === 'large',\n          'badge--flag': badgeStyle === 'flag',\n        },\n        color && `badge--${color}`\n      )}"
  },
  {
    "name": "KeyValuePair",
    "label": "KeyValuePair",
    "dir": "src/components/KeyValuePair/KeyValuePair.tsx",
    "file": "src/components/KeyValuePair/KeyValuePair.tsx",
    "lang": "tsx",
    "lines": 45,
    "code": "import React, { useMemo } from 'react';\nimport { CustomElementProps } from '../../hooks/useCustomElement';\n\nexport type KeyValuePairSize = 'tiny' | 'small' | 'regular' | 'large' | 'huge';\n\nexport interface KeyValuePairProps extends CustomElementProps {\n  label?: string;\n  size?: KeyValuePairSize;\n  unit?: string;\n  value?: number;\n}\n\nconst KeyValuePair = React.forwardRef(\n  ({ label, size, unit, value, ...props }: KeyValuePairProps, ref: React.Ref<HTMLDivElement>) => {\n    const fontSize = useMemo(() => {\n      switch (size) {\n        case 'tiny':\n          return 22;\n        case 'small':\n          return 30;\n        case 'regular':\n          return 40;\n        case 'large':\n          return 60;\n        case 'huge':\n          return 74;\n        default:\n          return undefined;\n      }\n    }, [size]);\n\n    return (\n      <div className=\"key-value\" ref={ref} {...props}>\n        {label ? <p className=\"label u--mb--- key-value__label\">{label}</p> : null}\n        <div className={`key-value__group heading-${fontSize || '40'}`}>\n          {value ? <span className=\"key-value__value u-mr---\">{value}</span> : null}\n          {unit ? <span className=\"key-value__units\">{unit}</span> : null}\n        </div>\n      </div>\n    );\n  }\n);\n\nexport default KeyValuePair;\n"
  },
  {
    "name": "Canvas",
    "label": "Canvas",
    "dir": "src/components/LayoutPanel/Canvas.tsx",
    "file": "src/components/LayoutPanel/Canvas.tsx",
    "lang": "tsx",
    "lines": 25,
    "code": "import React from 'react';\nimport cx from 'classnames';\nimport { CustomElementProps } from '../../hooks/useCustomElement';\n\nexport type CanvasBackgroundColor = 'white' | 'gray-100' | 'gray-300' | 'gray-1300' | 'gray-1400' | 'gray-1500';\n\nexport interface CanvasProps extends CustomElementProps {\n  background?: CanvasBackgroundColor;\n  className?: string;\n}\n\nconst Canvas = React.forwardRef(({ background, children, ...props }: CanvasProps, ref: React.Ref<HTMLDivElement>) => {\n  return (\n    <section\n      className={cx('box box--border-none', background && background !== 'white' ? `box--bg-${background}` : null)}\n      ref={ref}\n      {...props}\n    >\n      {children}\n    </section>\n  );\n});\n\nexport default Canvas;\n"
  },
  {
    "name": "FixPanel",
    "label": "FixPanel",
    "dir": "src/components/LayoutPanel/FixPanel.tsx",
    "file": "src/components/LayoutPanel/FixPanel.tsx",
    "lang": "tsx",
    "lines": 25,
    "code": "import React from 'react';\nimport cx from 'classnames';\nimport { PanelProps } from './type';\n\nconst FixPanel = React.forwardRef(\n  ({ fill, position, children, className, ...props }: PanelProps, ref: React.Ref<HTMLDivElement>) => {\n    return (\n      <div\n        className={cx(\n          'box box--border-none box--elevation-12dp',\n          fill && fill !== 'white' ? `box--bg-${fill}` : null,\n          position ? `box--fix-${position}` : null,\n          className\n        )}\n        ref={ref}\n        {...props}\n      >\n        {children}\n      </div>\n    );\n  }\n);\n\nexport default FixPanel;\n"
  },
  {
    "name": "FloatPanel",
    "label": "FloatPanel",
    "dir": "src/components/LayoutPanel/FloatPanel.tsx",
    "file": "src/components/LayoutPanel/FloatPanel.tsx",
    "lang": "tsx",
    "lines": 32,
    "code": "import React, { CSSProperties } from 'react';\nimport cx from 'classnames';\nimport { PanelProps } from './type';\n\nconst FloatPanel = React.forwardRef(\n  ({ fill, position, children, className, style, ...props }: PanelProps, ref: React.Ref<HTMLDivElement>) => {\n    const panelStyle: CSSProperties = {\n      zIndex: 1200,\n      transform: `translate(0px, 0px)`,\n      ...style,\n    };\n\n    return (\n      <div\n        className={cx(\n          'box box--border-none box--elevation-12dp',\n          fill && fill !== 'white' ? `box--bg-${fill}` : null,\n          position ? `box--float-${position}` : null,\n          className\n        )}\n        ref={ref}\n        style={panelStyle}\n        {...props}\n      >\n        {children}\n      </div>\n    );\n  }\n);\n\nexport default FloatPanel;\n"
  },
  {
    "name": "Panel",
    "label": "Panel",
    "dir": "src/components/LayoutPanel/Panel.tsx",
    "file": "src/components/LayoutPanel/Panel.tsx",
    "lang": "tsx",
    "lines": 49,
    "code": "import React, { useMemo, CSSProperties } from 'react';\nimport cx from 'classnames';\nimport { CustomElementProps } from '../../hooks/useCustomElement';\nimport { PanelFillColor, PanelStroke } from './type';\n\nexport interface PanelProps extends CustomElementProps {\n  fill?: PanelFillColor;\n  stroke?: PanelStroke;\n  style?: CSSProperties;\n}\n\nconst Panel = React.forwardRef(\n  ({ fill, stroke, children, className, ...props }: PanelProps, ref: React.Ref<HTMLDivElement>) => {\n    const panelStroke = useMemo(() => {\n      switch (stroke) {\n        case 'no-border':\n          return 'box--border-none';\n        case 'gray-300':\n          return 'box--border-gray-300';\n        case 'gray-1100':\n          return 'box--border-gray-1100';\n        case '1dp':\n          return 'box--border-none box--elevation-1dp';\n        case '12dp':\n          return 'box--border-none box--elevation-12dp';\n        default:\n          return 'box--border-none';\n      }\n    }, [stroke]);\n\n    return (\n      <div\n        className={cx(\n          'box',\n          fill && fill !== 'white' ? `box--bg-${fill}` : null,\n          stroke ? panelStroke : 'box--border-none',\n          className\n        )}\n        ref={ref}\n        {...props}\n      >\n        {children}\n      </div>\n    );\n  }\n);\n\nexport default Panel;\n"
  },
  {
    "name": "List",
    "label": "列表页",
    "dir": "src/components/List/List.tsx",
    "file": "src/components/List/List.tsx",
    "lang": "tsx",
    "lines": 39,
    "code": "import type { ItemModel } from '@internal-ux/eds-list/models/item-model';\nimport type { ItemViewModel } from '@internal-ux/eds-list/models/item-view-model';\nimport type { DragDataModel } from '@internal-ux/eds-list/models/drag-data-model';\nimport type { I18nTextModel } from '@internal-ux/eds-list/models/i18n-text-model';\nimport type { DropPositionModel } from '@internal-ux/eds-list/models/drop-position-model';\nimport { CustomElementProps, CustomElement } from '../../hooks/useCustomElement';\nimport createCustomElementWrap from '../../hooks/createCustomElementWrap';\n\ntype ItemDragStartEvent = CustomEvent<DragDataModel>;\ntype ItemDragEndEvent = CustomEvent<DropPositionModel>;\ntype ItemDropEvent = CustomEvent<number>;\ntype OrderChangedEvent = CustomEvent<ItemModel[]>;\ntype SelectionChangedEvent = CustomEvent<ItemViewModel[]>;\n\nexport interface ListProps extends CustomElementProps {\n  dragData?: DragDataModel;\n  i18nText?: I18nTextModel;\n  isSorted?: boolean;\n  items: ItemModel[];\n  listStyle?: 'dragDrop' | 'static';\n  selectedItems: ItemModel[];\n  showHeader?: boolean;\n  showItemCount?: boolean;\n  \n  onItemDragStart?: (detail: ItemDragStartEvent['detail'], event: ItemDragStartEvent) => void;\n  onItemDragEnd?: (detail: ItemDragEndEvent['detail'], event: ItemDragEndEvent) => void;\n  onItemDrop?: (detail: ItemDropEvent['detail'], event: ItemDropEvent) => void;\n  onOrderChanged?: (detail: OrderChangedEvent['detail'], event: OrderChangedEvent) => void;\n  onSelectionChanged?: (detail: SelectionChangedEvent['detail'], event: SelectionChangedEvent) => void;\n}\n\nexport type ListCustomElemtn = CustomElement<\n  ListProps,\n  'onItemDragStart' | 'onItemDragEnd' | 'onItemDrop' | 'onOrderChanged' | 'onSelectionChanged'\n>;\n\nconst List = createCustomElementWrap<ListProps>('eds-list');\nexport default List;\n"
  },
  {
    "name": "Masthead",
    "label": "Masthead",
    "dir": "src/components/Masthead/Masthead.tsx",
    "file": "src/components/Masthead/Masthead.tsx",
    "lang": "tsx",
    "lines": 50,
    "code": "import { CustomElementProps, CustomElement } from '../../hooks/useCustomElement';\nimport createCustomElementWrap from '../../hooks/createCustomElementWrap';\nimport { IconProps } from '../Icon';\n\nexport type HamburgerIconClickedEvent = CustomEvent<{ isToggleIconHamburger: boolean }>;\n\nexport type CloseIconClickedEvent = CustomEvent<{ isToggleIconHamburger: boolean }>;\n\nexport type ResponsiveScreenChangeEvent = CustomEvent<{ previousScreen: string; currentScreen: string }>;\n\nexport type LogoClickedEvent = CustomEvent;\n\nexport interface MastheadProps extends CustomElementProps {\n  forceShowHamburger?: boolean;\n  icon?: IconProps;\n  isBrandLink?: boolean;\n  isSidenavCollapsible?: boolean;\n  isToggleIconHamburger?: boolean;\n  location?: 'sidebar' | 'default'; // TODO: doesn't seem to work yet\n  /**\n   * @deprecated\n   */\n  logo?: string;\n  name: string;\n  status?: Array<{\n    name: string;\n    content: string;\n  }>;\n  topNotificationText?: string;\n  type?: 'default' | 'skinny';\n\n  onBrandClicked?: () => void;\n  onCloseIconClicked?: (detail: CloseIconClickedEvent['detail'], event: CloseIconClickedEvent) => void;\n  onHamburgerIconClicked?: (detail: HamburgerIconClickedEvent['detail'], event: HamburgerIconClickedEvent) => void;\n  onLogoClicked?: (detail: LogoClickedEvent['detail'], event: LogoClickedEvent) => void;\n  onNameClicked?: (name: string) => void;\n  onResponsiveScreenChange?: (\n    detail: ResponsiveScreenChangeEvent['detail'],\n    event: ResponsiveScreenChangeEvent\n  ) => void;\n}\n\nexport type MastheadCustomElement = CustomElement<\n  MastheadProps,\n  'onNameClicked' | 'onBrandClicked' | 'onHamburgerIconClicked' | 'onCloseIconClicked' | 'onResponsiveScreenChange'\n>;\n\nconst Masthead = createCustomElementWrap<MastheadProps>('eds-masthead');\nexport default Masthead;\n"
  },
  {
    "name": "Menu",
    "label": "菜单导航",
    "dir": "src/components/Menu/Menu.tsx",
    "file": "src/components/Menu/Menu.tsx",
    "lang": "tsx",
    "lines": 54,
    "code": "import { CustomElementProps, CustomElement } from '../../hooks/useCustomElement';\nimport createCustomElementWrap from '../../hooks/createCustomElementWrap';\n\nimport { IconProps } from '../Icon';\n\nexport interface MenuItem {\n  label: string;\n  secondaryText?: string;\n  group?: boolean;\n  isRemovable?: boolean;\n  isDisabled?: boolean;\n  icon?: IconProps;\n  children?: MenuItem[];\n  key?: unknown;\n  isSelected?: boolean;\n}\n\nexport type ItemSelectedEvent = CustomEvent<MenuItem>;\n\nexport type ItemRemovedEvent = CustomEvent<MenuItem>;\n\nexport interface MenuProps extends CustomElementProps {\n  alignment?: 'left' | 'right';\n  alternateBackground?: boolean;\n  border?: 'default' | 'primary' | 'secondary' | 'tertiary' | 'quaternary';\n  boundingTarget?: unknown;\n  container?: string;\n  iconPosition?: 'left' | 'right';\n  isMenuExpandable?: boolean;\n  isOpened?: boolean;\n  menuMaxWidth?: string;\n  menuWidth?: string;\n  preventMobileFullView?: boolean;\n  submenuAutoPosition?: 'left' | 'right';\n  submenuDefaultPosition?: 'right' | 'left';\n  trigger?: unknown;\n  items: MenuItem[];\n\n  onOpen?: () => void;\n  onClose?: () => void;\n  onItemSelected?: (detail: ItemSelectedEvent['detail'], event: ItemSelectedEvent) => void;\n  onItemRemoved?: (detail: ItemRemovedEvent['detail'], event: ItemRemovedEvent) => void;\n}\n\nexport type MenuCustomElement = CustomElement<MenuProps, 'onOpen' | 'onClose' | 'onItemRemoved' | 'onItemSelected'> & {\n  toggle: () => void;\n  open: () => void;\n  close: () => void;\n};\n\nconst Menu = createCustomElementWrap<MenuProps>('eds-menu');\n\nexport default Menu;\n"
  },
  {
    "name": "Modal",
    "label": "Modal",
    "dir": "src/components/Modal/Modal.tsx",
    "file": "src/components/Modal/Modal.tsx",
    "lang": "tsx",
    "lines": 50,
    "code": "import { CustomElementProps, CustomElement } from '../../hooks/useCustomElement';\nimport createCustomElementWrap from '../../hooks/createCustomElementWrap';\n\nexport type CheckboxChangedEvent = CustomEvent<{ value: unknown; checked: boolean }>;\n\nexport interface ModalProps extends CustomElementProps {\n  acceptLabel?: string;\n  acceptState?: boolean;\n  border?: 'default' | 'primary' | 'secondary' | 'tertiary' | 'quaternary';\n  checkboxChanged?: boolean;\n  disableAcceptState?: boolean;\n  disableRejectState?: boolean;\n  heading?: string;\n  height?: string;\n  hideCloseButton?: boolean;\n  isAnimated?: boolean;\n  isCustomScrollBar?: boolean;\n  isManualCloseOnAccept?: boolean;\n  isOpened?: boolean;\n  modalBackdrop?: 'dismiss' | 'static';\n  modeless?: boolean;\n  optionLabel?: string;\n  rejectButtonStyle?: string;\n  rejectLabel?: string;\n  rejectState?: boolean;\n  size?: null | 'medium' | 'large' | 'xlarge' | 'flexible';\n  /**\n   * @deprecated\n   */\n  target?: unknown;\n  width?: string;\n\n  onOpen?: () => void;\n  onClose?: () => void;\n  onAcceptAction?: () => void;\n  onRejectAction?: () => void;\n  onCheckboxChanged?: (detail: CheckboxChangedEvent['detail'], event: CheckboxChangedEvent) => void;\n}\n\nexport type ModalCustomElement = CustomElement<\n  ModalProps,\n  'onOpen' | 'onClose' | 'onAcceptAction' | 'onRejectAction' | 'onCheckboxChanged'\n> & {\n  readonly checkboxChanged: boolean;\n};\n\nconst Modal = createCustomElementWrap<ModalProps>('eds-modal');\n\nexport default Modal;\n"
  },
  {
    "name": "MultiSelect",
    "label": "MultiSelect",
    "dir": "src/components/MultiSelect/MultiSelect.tsx",
    "file": "src/components/MultiSelect/MultiSelect.tsx",
    "lang": "tsx",
    "lines": 26,
    "code": "import createCustomElementWrap from '../../hooks/createCustomElementWrap';\n\nimport { SelectProps, SelectItem } from '../Select';\n\nexport type ChangeEvent = CustomEvent<SelectItem[]>;\nexport type SelectAllEvent = CustomEvent<{ selectedItems: SelectItem[] }>;\n\nexport interface MultiSelectProps extends Omit<SelectProps, 'selectedValue' | 'onChange'> {\n  isMultiSelectFilterTags?: boolean;\n  isSelectAllEnabled?: boolean;\n  isSelectAllSelected?: boolean;\n  multiSelectedText?: string;\n  multiSelectionDisplayMode?: 'summary' | 'listed';\n  selectAllText?: string;\n  selectedValue?: SelectItem[];\n  pinnedMode?: boolean;\n  onChange?: (value: ChangeEvent['detail'], event: ChangeEvent) => void;\n  onSelectedAll?: (detail: SelectAllEvent['detail'], event: SelectAllEvent) => void;\n}\n\nconst MultiSelect = createCustomElementWrap<MultiSelectProps>('eds-select', undefined, {\n  isMultiple: true,\n});\n\nexport default MultiSelect;\n"
  },
  {
    "name": "MultiStepWizard",
    "label": "MultiStepWizard",
    "dir": "src/components/MultiStepWizard/MultiStepWizard.tsx",
    "file": "src/components/MultiStepWizard/MultiStepWizard.tsx",
    "lang": "tsx",
    "lines": 245,
    "code": "import cx from 'classnames';\nimport React from 'react';\nimport Icon from '../Icon';\n\nimport './MultiStepWizard.scss';\nimport { CustomElementProps } from '../../hooks/useCustomElement';\n\nexport type StepProps = {\n  additionalText?: string;\n  completed?: boolean;\n  index: number;\n  name?: string;\n  text?: string;\n};\n\nexport interface MultiStepWizardProps extends CustomElementProps {\n  currentStep: StepProps;\n  isCompleted?: boolean;\n  isDisabled?: boolean;\n  isHorizontal?: boolean;\n  isLabels?: boolean;\n  isLargeSize?: boolean;\n  isSecondaryContentPosition?: boolean;\n  isSecondaryLabels?: boolean;\n  openedStep?: StepProps;\n  steps: StepProps[];\n  type: 'standard' | 'accordion' | 'accordion-secondary' | 'floating-panel' | 'chevron';\n  onOpenStep?: (step: StepProps) => void;\n  onStepCompleted?: (step: StepProps) => void;\n}\n\nconst Step = ({\n  first = false,\n  isCompleted = false,\n  isDisabled = false,\n  isHorizontal = false,\n  isLabels = false,\n  isLargeSize = false,\n  isOpened = false,\n  isSecondaryLabels = false,\n  isSecondaryContentPosition = false,\n  step,\n  type,\n  onOpenStep,\n  onStepCompleted,\n}: Omit<MultiStepWizardProps, 'steps' | 'currentStep'> & { first?: boolean; isOpened?: boolean; step: StepProps }) => {\n  const standard = type === 'standard';\n  const accordion = type === 'accordion';\n  const accordionSecondary = type === 'accordion-secondary';\n  const floatingPanel = type === 'floating-panel';\n  const chevron = type === 'chevron';\n\n  const additionalAttributes = (() => {\n    const disabled = isDisabled ? { disabled: true } : {};\n    let openAttributes = {};\n    if (isOpened) {\n      switch (type) {\n        case 'accordion':\n        case 'accordion-secondary':\n          openAttributes = { 'aria-expanded': true, 'aria-controls': `panel-${step.index}`, ...disabled };"
  },
  {
    "name": "Navigation",
    "label": "Navigation",
    "dir": "src/components/Navigation/Navigation.tsx",
    "file": "src/components/Navigation/Navigation.tsx",
    "lang": "tsx",
    "lines": 53,
    "code": "import { NavigationIcon } from '@internal-ux/eds-navigation/model/navigation_models';\nimport { CustomElementProps, CustomElement } from '../../hooks/useCustomElement';\nimport createCustomElementWrap from '../../hooks/createCustomElementWrap';\n// TODO: Should consume navigation component's types\nexport interface NavigationItemProps {\n  label: string;\n  id?: string;\n  href?: string;\n  target?: '_blank' | '_self' | '_parent' | '_top' | string;\n  children?: NavigationItemProps[];\n  icon?: NavigationIcon;\n  isOpened?: boolean;\n  skipSelect?: boolean;\n}\n\nexport interface NavigationMainItemProps extends NavigationItemProps {\n  megaMenu?: boolean;\n  isSelected?: boolean;\n  /**\n   * @deprecated\n   */\n  isLink?: boolean;\n  /**\n   * @deprecated\n   */\n  url?: string;\n}\n\nexport type MainItemSelectedEvent = CustomEvent<NavigationItemProps>;\n\nexport type MainItemHoveredEvent = CustomEvent<NavigationItemProps>;\n\nexport type SubItemSelectedEvent = CustomEvent<NavigationItemProps>;\n\nexport interface NavigationProps extends CustomElementProps {\n  hideChevrons?: boolean;\n  items: NavigationMainItemProps[];\n  megaMenu?: boolean;\n  type?: 'default' | 'skinny';\n  useHover?: boolean;\n  onMainItemSelected?: (detail: MainItemSelectedEvent['detail'], event: MainItemSelectedEvent) => void;\n  onMainItemHovered?: (detail: MainItemHoveredEvent['detail'], event: MainItemHoveredEvent) => void;\n  onSubItemSelected?: (detail: SubItemSelectedEvent['detail'], event: SubItemSelectedEvent) => void;\n}\n\nexport type NavigationCustomElement = CustomElement<\n  NavigationProps,\n  'onMainItemSelected' | 'onMainItemHovered' | 'onSubItemSelected'\n>;\n\nconst Navigation = createCustomElementWrap<NavigationProps>('eds-navigation');\nexport default Navigation;\n"
  },
  {
    "name": "PageNumbers",
    "label": "PageNumbers",
    "dir": "src/components/Pagination/PageNumbers.tsx",
    "file": "src/components/Pagination/PageNumbers.tsx",
    "lang": "tsx",
    "lines": 239,
    "code": "import React, { useCallback, useMemo, useState } from 'react';\n\nimport Icon from '../Icon';\n\nexport type Labels = {\n  previous?: string;\n  next?: string;\n  aria?: {\n    previous?: string;\n    next?: string;\n  };\n};\nexport interface ButtonProps {\n  current: number;\n  labels?: Labels;\n  onUpdatePage: (current: number) => void;\n}\n\nexport interface PrevButtonProps extends ButtonProps {\n  onPrevPageClick: () => void;\n}\n\nexport const PrevButton = ({ current, onUpdatePage, onPrevPageClick, labels }: PrevButtonProps) => {\n  const prevPage = () => {\n    onUpdatePage(current - 1);\n    if (onPrevPageClick) {\n      onPrevPageClick();\n    }\n  };\n\n  const prevButtonContent = (\n    <>\n      <Icon\n        filename=\"ico-caret-left-32\"\n        svgStyle={{ height: 16, width: 16 }}\n        loadMethod=\"name\"\n        className=\"pagination__icon\"\n      />\n      {labels ? <span className=\"pagination__label\">{labels.previous}</span> : null}\n    </>\n  );\n\n  const prevButton =\n    current === 1 ? (\n      <li className=\"pagination__item\">{prevButtonContent}</li>\n    ) : (\n      <li className=\"pagination__item\">\n        <button\n          type=\"button\"\n          aria-label={labels && labels.aria ? labels.aria.previous : undefined}\n          className=\"pagination__stepper\"\n          onClick={prevPage}\n        >\n          {prevButtonContent}\n        </button>\n      </li>\n    );\n\n  return prevButton;\n};"
  },
  {
    "name": "PageRows",
    "label": "PageRows",
    "dir": "src/components/Pagination/PageRows.tsx",
    "file": "src/components/Pagination/PageRows.tsx",
    "lang": "tsx",
    "lines": 104,
    "code": "import React, { useLayoutEffect, useState } from 'react';\nimport cx from 'classnames';\n\nimport Icon from '../Icon';\n\nimport './PageRows.scss';\n\nexport type SetNumberOfRowsEvent = CustomEvent<number>;\n\nexport type Labels = {\n  leftText?: string;\n  rightText?: string;\n};\n\nexport type PaginationPerRowsProps = {\n  selectedOption: number;\n  rowCountOptions: number[];\n  labels?: Labels;\n  onRowSelected?: (arg: number) => void;\n};\n\nconst PaginationPerRows = ({ selectedOption, rowCountOptions, labels, onRowSelected }: PaginationPerRowsProps) => {\n  const [currentOption, setCurrentOption] = useState(rowCountOptions[selectedOption]);\n  const [isOpened, setIsOpened] = useState(false);\n\n  useLayoutEffect(() => {\n    const toggleClickHandler = () => setIsOpened(!isOpened);\n    const selectContainer = document.querySelector('.select__container');\n    if (selectContainer) {\n      selectContainer.addEventListener('click', toggleClickHandler);\n      return () => selectContainer.removeEventListener('click', toggleClickHandler);\n    }\n\n    return () => undefined;\n  });\n\n  const selectOption = (value: number) => {\n    setCurrentOption(value);\n    if (onRowSelected) {\n      onRowSelected(value);\n    }\n  };\n\n  const rowCountItems = rowCountOptions.map((option, index) => (\n    <div\n      role=\"option\"\n      aria-selected=\"false\"\n      tabIndex={index}\n      className={cx('select__option', {\n        ' select__option--selected': option === currentOption,\n      })}\n      onClick={() => selectOption(option)}\n      onKeyPress={() => selectOption(option)}\n    >\n      <span className=\"select__option-label\">{option}</span>\n    </div>\n  ));\n\n  return (\n    <div className=\"pagination\">"
  },
  {
    "name": "PatientBanner",
    "label": "PatientBanner",
    "dir": "src/components/PatientBanner/PatientBanner.tsx",
    "file": "src/components/PatientBanner/PatientBanner.tsx",
    "lang": "tsx",
    "lines": 43,
    "code": "import { CustomElementProps, CustomElement } from '../../hooks/useCustomElement';\nimport createCustomElementWrap from '../../hooks/createCustomElementWrap';\n\nexport interface Patient {\n  id?: number;\n  label: string;\n  data: Array<Record<string, unknown>>;\n}\n\nexport type PatientSelectedEvent = CustomEvent<Patient | Patient[]>;\nexport type PatientRemovedEvent = CustomEvent<Patient>;\nexport type PatientTabActivatedEvent = CustomEvent<Patient>;\n\nexport interface PatientBannerProps extends CustomElementProps {\n  isCollapsible?: boolean;\n  isColumns?: boolean;\n  isCompressed?: boolean;\n  isDarkTheme?: boolean;\n  isDropdownHidden?: boolean;\n  isIconHidden?: boolean;\n  isStacked?: boolean;\n  isTabsMode?: boolean;\n  panelHeaderInputPlaceholder?: string;\n  patient?: Patient;\n  patients?: Patient[];\n  patientsList: Patient[];\n  placeholder?: string;\n  type?: 'default' | 'skinny';\n  onPatientSelected?: (detail: PatientSelectedEvent['detail'], event: PatientSelectedEvent) => void;\n  onPatientRemoved?: (patient: PatientRemovedEvent['detail'], event: PatientRemovedEvent) => void;\n  onPatientTabActivated?: (patient: PatientRemovedEvent['detail'], event: PatientRemovedEvent) => void;\n  onPatientDataExpanded?: () => void;\n  onPatientDataCollapsed?: () => void;\n}\n\nexport type PatientBannerCustomElement = CustomElement<\n  PatientBannerProps,\n  'onPatientSelected' | 'onPatientRemoved' | 'onPatientDataExpanded' | 'onPatientDataCollapsed'\n>;\n\nconst PatientBanner = createCustomElementWrap<PatientBannerProps>('eds-patient-banner');\nexport default PatientBanner;\n"
  },
  {
    "name": "Popover",
    "label": "Popover",
    "dir": "src/components/Popover/Popover.tsx",
    "file": "src/components/Popover/Popover.tsx",
    "lang": "tsx",
    "lines": 40,
    "code": "import type { ValidOrientationEntry } from '@internal-ux/eds-popover/types';\nimport { CustomElementProps, CustomElement } from '../../hooks/useCustomElement';\nimport createCustomElementWrap from '../../hooks/createCustomElementWrap';\n\nexport interface PopoverProps extends CustomElementProps {\n  appendTo?: HTMLElement | string;\n  background?: 'default' | 'contrast' | 'educational';\n  border?: 'default' | 'primary' | 'secondary' | 'tertiary' | 'quaternary';\n  boundingTarget?: 'window' | HTMLElement | string;\n  closesOnScroll?: boolean;\n  headingText?: string;\n  isAutoOrientation?: boolean;\n  isHeading?: boolean;\n  isOpened?: boolean;\n  isStatic?: boolean;\n  orientation?: ValidOrientationEntry;\n  pointerPosition?: 'auto' | 'center' | 'centerpositive' | 'centernegative';\n  popoverCssClass?: string;\n  positionStrategy?: 'absolute' | 'fixed';\n  /**\n   * @deprecated as per EDS' doc\n   */\n  showPopover?: boolean;\n  target?: HTMLElement | string;\n  triggerAction?: ('hover' | 'click')[];\n  width?: number;\n  minWidth?: number;\n  maxWidth?: number;\n  onOpen?: () => void;\n  onClose?: () => void;\n}\n\nexport type PopoverCustomElement = CustomElement<PopoverProps, 'onOpen' | 'onClose'> & {\n  open?: () => void;\n  close?: () => void;\n};\n\nconst Popover = createCustomElementWrap<PopoverProps>('eds-popover');\nexport default Popover;\n"
  },
  {
    "name": "ProgressIndicator",
    "label": "ProgressIndicator",
    "dir": "src/components/ProgressIndicator/ProgressIndicator.tsx",
    "file": "src/components/ProgressIndicator/ProgressIndicator.tsx",
    "lang": "tsx",
    "lines": 32,
    "code": "import { CustomElementProps, CustomElement } from '../../hooks/useCustomElement';\nimport createCustomElementWrap from '../../hooks/createCustomElementWrap';\n\nexport type IndicatorType = 'linear' | 'circular';\n\nexport type CanceledEvent = CustomEvent<{ progressValue: number }>;\n\nexport type CompletedEvent = CustomEvent;\n\nexport type PausedEvent = CustomEvent<{ progressValue: number }>;\n\nexport type PlayedEvent = CustomEvent<{ progressValue: number }>;\n\nexport interface ProgressIndicatorProps extends CustomElementProps {\n  indicatorType: IndicatorType;\n  isCancelable?: boolean;\n  isPausable?: boolean;\n  labelPrimary?: string;\n  labelSecondary?: string;\n  progressLabel?: boolean;\n  progressValue: number;\n  onCanceled?: (detail: CanceledEvent['detail'], event: CanceledEvent) => void;\n  onCompleted?: (detail: CompletedEvent['detail'], event: CompletedEvent) => void;\n  onPaused?: (detail: PausedEvent['detail'], event: PausedEvent) => void;\n  onPlayed?: (detail: PlayedEvent['detail'], event: PlayedEvent) => void;\n}\n\nexport type ProgressIndicatorCustomElement = CustomElement<ProgressIndicatorProps, 'onCanceled' | 'onCompleted'>;\n\nconst ProgressIndicator = createCustomElementWrap<ProgressIndicatorProps>('eds-indicator');\nexport default ProgressIndicator;\n"
  },
  {
    "name": "EDSFormInput",
    "label": "表单",
    "dir": "src/components/ReactFormHook/EDSFormInput.tsx",
    "file": "src/components/ReactFormHook/EDSFormInput.tsx",
    "lang": "tsx",
    "lines": 49,
    "code": "import React, { ReactElement } from 'react';\nimport AutoIcon from '../Icon/AutoIcon';\n\nconst EDSFormInput = ({\n  error,\n  indication,\n  label,\n  children,\n  required,\n}: {\n  error?: string;\n  indication?: string;\n  label?: string;\n  children: ReactElement;\n  required?: boolean;\n}) => {\n  return (\n    <div className=\"flex u-mb--\">\n      <label htmlFor=\"uniqueComponentId\" className=\"form__label label__container form__label--bottom u--base-1/6\">\n        <span className=\"form__label-inner-wrap\">\n          <span>\n            {label ?? null} {required ? <span aria-label=\"required\">*</span> : null}\n          </span>\n        </span>\n      </label>\n      <div className=\"u--base-1/1\">\n        <div className=\"flex flex--row\" aria-invalid={!!error}>\n          {children}\n        </div>\n        <div>\n          {indication ? (\n            <div className=\"form__info-text\" id=\"uniqueTextId\">\n              {indication}\n            </div>\n          ) : null}\n          {error ? (\n            <div role=\"alert\" className=\"form__error-text\">\n              <AutoIcon icon={{ filename: 'ico-form-error-16', loadMethod: 'name' }} className=\"icon u-mr----\" />\n              {error}\n            </div>\n          ) : null}\n        </div>\n      </div>\n    </div>\n  );\n};\n\nexport default EDSFormInput;\n"
  },
  {
    "name": "Search",
    "label": "检索",
    "dir": "src/components/Search/Search.tsx",
    "file": "src/components/Search/Search.tsx",
    "lang": "tsx",
    "lines": 53,
    "code": "import { CustomElementProps, CustomElement } from '../../hooks/useCustomElement';\nimport createCustomElementWrap from '../../hooks/createCustomElementWrap';\n\nimport { SelectItem } from '../Select';\n\nexport type InputEvent = CustomEvent<{ term: string }>;\n\nexport type InputClearEvent = CustomEvent;\n\nexport type ChangeEvent = CustomEvent<SearchProps['selectedValue']>;\n\nexport type AssistedSearchChangeEvent = CustomEvent<{ type: string }>;\n\nexport type TermSubmittedEvent = CustomEvent<{ term: string }>;\n\nexport type AdvancedSearchEvent = CustomEvent;\n\nexport interface SearchProps extends CustomElementProps {\n  assistedSearchType?: 'qrcode' | 'voice' | 'type-in';\n  dropdownPanelMaxWidthPercent?: number;\n  isAdvancedSearch?: boolean;\n  isAdvancedSearchBadge?: boolean;\n  isDarkTheme?: boolean;\n  isSearchTrigger?: boolean;\n  notFoundText?: string;\n  placeholder?: string;\n  searchFunction?: 'searchStartsWith' | 'searchContains';\n  searchItems: SelectItem[];\n  searchTerm?: string;\n  selectedValue?: SelectItem;\n\n  onChange?: (detail: ChangeEvent['detail'], event: ChangeEvent) => void;\n  onInput?: (detail: InputEvent['detail'], event: InputEvent) => void;\n  onInputClear?: (detail: InputClearEvent['detail'], event: InputClearEvent) => void;\n  onAssistedSearchChange?: (detail: AssistedSearchChangeEvent['detail'], event: AssistedSearchChangeEvent) => void;\n  onAdvancedSearch?: (detail: AdvancedSearchEvent['detail'], event: AdvancedSearchEvent) => void;\n  onTermSubmitted?: (detail: TermSubmittedEvent['detail'], event: TermSubmittedEvent) => void;\n  /**\n   * @deprecated\n   */\n  onClear?: () => void;\n}\n\nexport type SearchCustomElement = CustomElement<SearchProps, 'onChange' | 'onInput' | 'onAssistedSearchChange'> & {\n  focus?(): void;\n};\n\nconst Search = createCustomElementWrap<SearchProps>('eds-search', {\n  onAssistedSearchChange: 'eds-assisted-search-change',\n});\n\nexport default Search;\n"
  },
  {
    "name": "Select",
    "label": "Select",
    "dir": "src/components/Select/Select.tsx",
    "file": "src/components/Select/Select.tsx",
    "lang": "tsx",
    "lines": 116,
    "code": "import { Moment } from 'moment';\n\nimport { SelectType as SelectTypeEnum } from '@internal-ux/eds-select/constants';\nimport { CustomElementProps, CustomElement } from '../../hooks/useCustomElement';\nimport createCustomElementWrap from '../../hooks/createCustomElementWrap';\nimport { IconProps } from '../Icon';\n\nexport type SelectType = `${SelectTypeEnum}`;\n\nexport interface SelectItem {\n  // eslint-disable-next-line @typescript-eslint/no-explicit-any\n  value: any;\n  label: string;\n  disabled?: boolean;\n  description?: string;\n  type?: 'hyperlink',\n  href?: string;\n}\n\nexport type AddEvent = CustomEvent<SelectItem>;\n\nexport type ChangeEvent = CustomEvent<SelectItem>;\n\nexport type HyperlinkClickedEvent = CustomEvent<SelectItem>;\n\nexport type FilterClearEvent = CustomEvent;\n\nexport type SearchEvent = CustomEvent<{\n  term: string;\n  items: SelectItem[];\n}>;\n\nexport type RemoveEvent = CustomEvent<SelectItem>;\n\nexport interface SelectProps extends CustomElementProps {\n  addDescriptionColumn?: boolean;\n  appendTo?: string;\n  bindLabel?: string;\n  bindValue?: string;\n  clearOptionText?: string;\n  closeOnSelect?: boolean;\n  descriptionColumnHeaderText?: string;\n  dropdownPanelMaxWidthPercent?: number;\n  dropdownPosition?: 'auto' | 'top' | 'bottom';\n  filterByInputPlaceholderText?: string;\n  hideIcon?: boolean;\n  icon?: IconProps;\n  isDarkTheme?: boolean;\n  isDisabled?: boolean;\n  isEditableSearchTerm?: boolean;\n  isError?: boolean;\n  isFixedHeaderColumns?: boolean;\n  isOpened?: boolean;\n  isRequired?: boolean;\n  isTypeInEnabled?: boolean;\n  itemMaxScrollHeight?: number;\n  items: SelectItem[];\n  labelColumnHeaderText?: string;\n  labelIcon?: IconProps;\n  leftIcon?: boolean;"
  },
  {
    "name": "SideNav",
    "label": "SideNav",
    "dir": "src/components/SideNav/SideNav.tsx",
    "file": "src/components/SideNav/SideNav.tsx",
    "lang": "tsx",
    "lines": 71,
    "code": "import { CustomElementProps, CustomElement, SlotElement } from '../../hooks/useCustomElement';\nimport createCustomElementWrap from '../../hooks/createCustomElementWrap';\n\nimport { IconProps } from '../Icon';\n\n// Side nav doesn't support children for sub items\nexport interface SideNavSubItemProps {\n  label: string;\n  icon?: IconProps;\n  isSelected?: boolean;\n  [key: string]: unknown;\n}\n\nexport interface SideNavItemProps {\n  children?: SideNavSubItemProps[];\n  label: string;\n  icon?: IconProps;\n  isSelected?: boolean;\n  isOpened?: boolean;\n  [key: string]: unknown;\n}\n\nexport interface SideNavMainItemProps extends SideNavItemProps {\n  children?: SideNavItemProps[];\n}\n\nexport type MainItemSelectedEvent = CustomEvent<SideNavMainItemProps>;\n\nexport type ItemSelectedEvent = CustomEvent<SideNavItemProps>;\n\nexport type SubItemSelectedEvent = CustomEvent<SideNavSubItemProps>;\n\nexport interface SideNavProps extends CustomElementProps {\n  auxiliaryCollapsedIcon?: IconProps;\n  collapsible?: boolean;\n  expandItems?: boolean;\n  expandMultiple?: boolean;\n  hideChevrons?: boolean;\n  items: SideNavMainItemProps[];\n  location?: 'sidebar' | 'default';\n\n  onMainItemSelected?: (detail: MainItemSelectedEvent['detail'], event: MainItemSelectedEvent) => void;\n  onItemSelected?: (detail: ItemSelectedEvent['detail'], event: ItemSelectedEvent) => void;\n  onSubItemSelected?: (detail: SubItemSelectedEvent['detail'], event: SubItemSelectedEvent) => void;\n  headerSlot?: SlotElement;\n  auxiliarySlot?: SlotElement;\n  utilitiesSlot?: SlotElement;\n}\n\nexport type SideNavCustomElement = CustomElement<\n  SideNavProps & {\n    // Declared Input methods doesn't work from Web Component\n    //\n    // Don't work properly : an error occured on the `detectChanges` call\n    //  - clickItem: (item: any, depth: number) => void;\n    //\n    // Next methods doesn't affect the component when triggered\n    //  - triggerNavLoad: (item: any) => void;\n    //  - selectItemAndParents: (item: any) => any[];\n"
  },
  {
    "name": "Slider",
    "label": "Slider",
    "dir": "src/components/Slider/Slider.tsx",
    "file": "src/components/Slider/Slider.tsx",
    "lang": "tsx",
    "lines": 51,
    "code": "import { CustomElementProps, CustomElement } from '../../hooks/useCustomElement';\nimport createCustomElementWrap from '../../hooks/createCustomElementWrap';\n\nexport interface SliderError {\n  maximum: number;\n  minimum: number;\n  value: number;\n  highValue: number;\n  invalidValue: number;\n}\n\nexport type HighValueEvent = CustomEvent<number>;\n\nexport type ValueEvent = CustomEvent<number>;\n\nexport type ErrorHighValueEvent = CustomEvent<SliderError>;\n\nexport type ErrorValueEvent = CustomEvent<SliderError>;\n\nexport interface SliderProps extends CustomElementProps {\n  disabled?: boolean;\n  hasError?: boolean;\n  hideLimitLabels?: boolean;\n  hidePointerLabels?: boolean;\n  highValue?: number;\n  isInRangeMode?: boolean;\n  isVolumeControlMode?: boolean;\n  maximum?: number;\n  minimum?: number;\n  noSwitchingRange?: boolean;\n  showTicks?: boolean;\n  showTicksValues?: boolean;\n  stepButtons?: boolean;\n  stepSize?: number;\n  textbox?: boolean;\n  value?: number;\n  vertical?: boolean;\n  onHighValue?: (highValue: HighValueEvent['detail'], event: HighValueEvent) => void;\n  onValue?: (value: ValueEvent['detail'], event: ValueEvent) => void;\n  onErrorHighValue?: (detail: ErrorHighValueEvent['detail'], event: ErrorHighValueEvent) => void;\n  onErrorValue?: (detail: ErrorValueEvent['detail'], event: ErrorValueEvent) => void;\n}\n\nexport type SliderCustomElement<P extends SliderProps = SliderProps> = CustomElement<\n  P,\n  'onHighValue' | 'onValue' | 'onErrorHighValue' | 'onErrorValue'\n>;\n\nconst Slider = createCustomElementWrap<SliderProps>('eds-slider');\nexport default Slider;\n"
  },
  {
    "name": "Spinbox",
    "label": "Spinbox",
    "dir": "src/components/Spinbox/Spinbox.tsx",
    "file": "src/components/Spinbox/Spinbox.tsx",
    "lang": "tsx",
    "lines": 32,
    "code": "import { CustomElementProps, CustomElement } from '../../hooks/useCustomElement';\nimport createCustomElementWrap from '../../hooks/createCustomElementWrap';\n\nexport type ValueChangedEvent = CustomEvent<{ type: SpinboxProps['type']; value: number }>;\n\nexport type ValueErrorEvent = CustomEvent<{ message: string; value: number }>;\n\nexport interface SpinboxProps extends CustomElementProps {\n  buttonLayout?: 'vertical' | 'horizontal';\n  disabled?: boolean;\n  errorState?: boolean;\n  iconType?: 'caret' | 'plus-minus';\n  inputList?: number[]; // Use two next props with type = 'array'\n  inputListValue?: number;\n  inputValue?: number; // Use with type = 'number'\n  isExponentAllowed?: boolean;\n  isIntergerOnly?: boolean;\n  max?: number;\n  min?: number;\n  step?: number;\n  type?: 'number' | 'array';\n  width?: number;\n\n  onValueChanged?: (detail: ValueChangedEvent['detail'], event: ValueChangedEvent) => void;\n  onValueError?: (detail: ValueErrorEvent['detail'], event: ValueErrorEvent) => void;\n}\n\nexport type SpinboxCustomElement = CustomElement<SpinboxProps, 'onValueChanged'>;\n\nconst Spinbox = createCustomElementWrap<SpinboxProps>('eds-spinbox');\nexport default Spinbox;\n"
  },
  {
    "name": "SwapList",
    "label": "列表页",
    "dir": "src/components/SwapList/SwapList.tsx",
    "file": "src/components/SwapList/SwapList.tsx",
    "lang": "tsx",
    "lines": 39,
    "code": "import type { ItemModel } from '@internal-ux/eds-swaplist/src/eds-list/models/item-model';\nimport type { I18nTextModel } from '@internal-ux/eds-swaplist/src/models/i18n-text-model';\nimport type { ItemViewModel } from '@internal-ux/eds-list/models/item-view-model';\n\nimport createCustomElementWrap from '../../hooks/createCustomElementWrap';\nimport { CustomElementProps } from '../../hooks/useCustomElement';\n\ntype ListChangeEvent = CustomEvent<ItemModel[]>;\ntype ClearPairedSelectionEvent = CustomEvent;\ntype FilteredViewChangedEvent = CustomEvent<ItemViewModel[]>;\ntype MoveItemsEvent = CustomEvent<ItemViewModel[]>;\n\nexport interface SwaplistProps extends CustomElementProps {\n  filterValue?: string;\n  hideMoveAll?: boolean;\n  hideSelectAll?: boolean;\n  i18nText?: I18nTextModel;\n  isListASorted?: boolean;\n  isListBSorted?: boolean;\n  listAFilterValue?: string;\n  listAItems: ItemModel[];\n  listBFilterValue?: string;\n  listBItems: ItemModel[];\n  listStyle?: 'style1' | 'style2';\n  showFilter?: boolean;\n  showListAFilter?: boolean;\n  showListBFilter?: boolean;\n\n  onClearPairedSelection?: (detail: ClearPairedSelectionEvent['detail'], event: ClearPairedSelectionEvent) => void;\n  onFilteredViewChanged?: (detail: FilteredViewChangedEvent['detail'], event: FilteredViewChangedEvent) => void;\n  onListAChanged?: (detail: ListChangeEvent['detail'], event: ListChangeEvent) => void;\n  onListBChanged?: (detail: ListChangeEvent['detail'], event: ListChangeEvent) => void;\n  onMoveItems?: (detail: MoveItemsEvent['detail'], event: MoveItemsEvent) => void;\n}\n\nconst Swaplist = createCustomElementWrap<SwaplistProps>('eds-swaplist');\n\nexport default Swaplist;\n"
  },
  {
    "name": "SystemNotification",
    "label": "SystemNotification",
    "dir": "src/components/SystemNotification/SystemNotification.tsx",
    "file": "src/components/SystemNotification/SystemNotification.tsx",
    "lang": "tsx",
    "lines": 70,
    "code": "import { DescriptionItems } from '@internal-ux/eds-system-notification/model/system-notification-models';\nimport { CustomElementProps, CustomElement, SlotElement } from '../../hooks/useCustomElement';\nimport createCustomElementWrap from '../../hooks/createCustomElementWrap';\n\nexport type ExpandIconClickedEvent = CustomEvent<{ isExpanded: boolean }>;\n\nexport interface SystemNotificationProps extends CustomElementProps {\n  collapsedActionText?: 'Expand notifications';\n  composeDescription?: DescriptionItems[];\n  counter?: number;\n  descriptionText?: string;\n  displayShadow?: boolean;\n  expandedActionText?: 'Collapse notifications';\n  headingText: string;\n  hideCloseIcon?: boolean;\n  isExpanded?: boolean;\n  isLoading?: boolean;\n  isNotificationBannerQueueEnabled?: boolean;\n  isNotificationQueueEnabled?: boolean;\n  isStacked?: boolean;\n  isStatic?: boolean;\n  layout?: 'single-line' | 'multi-line' | 'top';\n  secondaryText?: string;\n  timeout?: number;\n  topmost?: boolean;\n  type:\n    | 'success'\n    | 'success-acknowledged'\n    | 'info-general'\n    | 'info-acknowledged'\n    | 'info-highlighted-option-1'\n    | 'info-highlighted-option-2'\n    | 'info-highlighted-option-3'\n    | 'info-highlighted-option-4'\n    | 'info-highlighted-option-5'\n    | 'info-highlighted-option-6'\n    | 'info-highlighted-option-7'\n    | 'info-highlighted-option-8'\n    | 'info-highlighted-option-9'\n    | 'high-severity-primary'\n    | 'high-severity-alt'\n    | 'high-severity-acknowledged'\n    | 'moderate-severity-primary'\n    | 'moderate-severity-alt'\n    | 'moderate-severity-acknowledged'\n    | 'low-severity-primary'\n    | 'low-severity-alt'\n    | 'low-severity-acknowledged';\n  useComposed?: boolean;\n  descriptionUtilitiesSlot?: SlotElement;\n  headingUtilitiesSlot?: SlotElement;\n\n  /**\n   * @deprecated in favor of `onCloseIconClicked`\n   */\n  onIconCloseClicked?: () => void;\n  onCloseIconClicked?: () => void;\n  onExpandIconClicked?: (detail: ExpandIconClickedEvent['detail'], event: ExpandIconClickedEvent) => void;\n}\n"
  },
  {
    "name": "Tabs",
    "label": "Tabs",
    "dir": "src/components/Tabs/Tabs.tsx",
    "file": "src/components/Tabs/Tabs.tsx",
    "lang": "tsx",
    "lines": 34,
    "code": "import { CustomElementProps, CustomElement } from '../../hooks/useCustomElement';\nimport createCustomElementWrap from '../../hooks/createCustomElementWrap';\n\nimport { TabsItemProps } from './TabsItem';\n\nexport type TabActivatedEvent = CustomEvent<TabsItemProps>;\nexport type TabRemovedEvent = CustomEvent<TabsItemProps>;\n\nexport interface TabsProps extends CustomElementProps {\n  activeTabIndex?: number;\n  hasRemovableTabs?: boolean;\n  isStickyHeader?: boolean;\n  isVertical?: boolean;\n  overflowMenuWidth?: 'auto' | string;\n  tabsMode?: 'modern' | 'classic';\n\n  onTabActivated?: (detail: TabActivatedEvent['detail'], event: TabActivatedEvent) => void;\n  onTabRemoved?: (detail: TabRemovedEvent['detail'], event: TabRemovedEvent) => void;\n}\n\nexport type TabsCustomElement = CustomElement<\n  TabsProps & {\n    preTabCloseValidatorFn: (data: { label: string; sortIndex: number; tabItemRef: Element; uniqueId: string }) => void;\n  },\n  'onTabActivated' | 'onTabRemoved'\n> & {\n  // Methods not working programmatically\n  activateTab?: () => void;\n  removeTab?: () => void;\n};\n\nconst Tabs = createCustomElementWrap<TabsProps>('eds-tabs');\nexport default Tabs;\n"
  },
  {
    "name": "TabsItem",
    "label": "TabsItem",
    "dir": "src/components/Tabs/TabsItem.tsx",
    "file": "src/components/Tabs/TabsItem.tsx",
    "lang": "tsx",
    "lines": 21,
    "code": "import { CustomElementProps, CustomElement } from '../../hooks/useCustomElement';\nimport createCustomElementWrap from '../../hooks/createCustomElementWrap';\nimport { IconProps } from '../Icon';\n\nexport type TabChanged = CustomEvent<TabsItemProps>;\n\nexport interface TabsItemProps extends CustomElementProps {\n  icon?: IconProps;\n  isDisabled?: boolean;\n  isPanelShown?: boolean;\n  label: string;\n  uniqueId?: string;\n\n  onTabChanged?: (detail: TabChanged['detail'], event: TabChanged) => void;\n}\n\nexport type TabsItemCustomElement = CustomElement<TabsItemProps>;\n\nconst TabsItem = createCustomElementWrap<TabsItemProps>('eds-tabs-item');\nexport default TabsItem;\n"
  },
  {
    "name": "TextNotificationBadge",
    "label": "TextNotificationBadge",
    "dir": "src/components/TextNotificationBadge/TextNotificationBadge.tsx",
    "file": "src/components/TextNotificationBadge/TextNotificationBadge.tsx",
    "lang": "tsx",
    "lines": 20,
    "code": "import cx from 'classnames';\nimport React from 'react';\n\nimport Badge, { BadgeProps } from '../Badge';\n\nexport interface TextNotificationProps extends BadgeProps {\n  isBold?: boolean;\n}\n\nconst TextNotificationBadge: React.FC<TextNotificationProps> = ({ isBold, label, children }: TextNotificationProps) => {\n  return (\n    <Badge className={cx('badge--notification')} aria-label={children}>\n      <span className=\"badge__count u-m0\">{label} </span>\n      <span className={cx('badge__text', !isBold ? 'text-16' : 'text-bold-16')}>{children}</span>\n    </Badge>\n  );\n};\n\nexport default TextNotificationBadge;\n"
  },
  {
    "name": "Textarea",
    "label": "Textarea",
    "dir": "src/components/Textarea/Textarea.tsx",
    "file": "src/components/Textarea/Textarea.tsx",
    "lang": "tsx",
    "lines": 31,
    "code": "import { FormEvent } from 'react';\n\nimport { CustomElementProps, CustomElement } from '../../hooks/useCustomElement';\nimport createCustomElementWrap from '../../hooks/createCustomElementWrap';\n\nexport type ValueEvent = CustomEvent<{ value: string }>;\n\nexport interface TextareaProps extends CustomElementProps {\n  charactersAvailableText?: string;\n  disabled?: boolean;\n  error?: boolean;\n  maxlength?: number;\n  placeholder?: string;\n  readonly?: boolean;\n  required?: boolean;\n  resizable?: boolean;\n  restrictMaxLength?: boolean;\n  rows?: number;\n  state?: 'regular' | 'error' | 'disabled';\n  value?: string;\n  onValue?: (detail: ValueEvent['detail'], event: ValueEvent) => void;\n  onChange?: (index: number, event: FormEvent<HTMLTextAreaElement> & { data: string }) => void;\n}\n\nexport type TextareaCustomElement = CustomElement<TextareaProps>;\n\nconst Textarea = createCustomElementWrap<TextareaProps>('eds-textarea', {\n  onChange: 'input',\n});\nexport default Textarea;\n"
  },
  {
    "name": "TimePicker",
    "label": "TimePicker",
    "dir": "src/components/TimePicker/TimePicker.tsx",
    "file": "src/components/TimePicker/TimePicker.tsx",
    "lang": "tsx",
    "lines": 38,
    "code": "import { Moment } from 'moment';\n\nimport { CustomElementProps, CustomElement } from '../../hooks/useCustomElement';\nimport createCustomElementWrap from '../../hooks/createCustomElementWrap';\n\nexport type TimeChangedEvent = CustomEvent<{\n  dateTime: Moment;\n  formattedValue: string;\n  timezone: string;\n  info: string;\n}>;\n\nexport type ClearEvent = CustomEvent;\n\nexport type ErrorEvent = CustomEvent<{ error: string }>;\n\nexport interface TimePickerProps extends CustomElementProps {\n  appendTo?: string;\n  clockType?: 12 | 24;\n  format?: string;\n  isDisabled?: boolean;\n  isError?: boolean;\n  locale?: string;\n  minuteSelectListInterval?: number;\n  momentObj?: Moment | null;\n  showTimezoneSelector?: boolean;\n  tzLabel?: string;\n  width?: number;\n  onTimeChanged?: (detail: TimeChangedEvent['detail'], event: TimeChangedEvent) => void;\n  onClear?: (detail: ClearEvent['detail'], event: ClearEvent) => void;\n  onError?: (detail: ErrorEvent['detail'], event: ErrorEvent) => void;\n}\n\nexport type TimePickerCustomElement = CustomElement<TimePickerProps>;\n\nconst TimePicker = createCustomElementWrap<TimePickerProps>('eds-time-picker');\nexport default TimePicker;\n"
  },
  {
    "name": "ToggleSwitch",
    "label": "ToggleSwitch",
    "dir": "src/components/ToggleSwitch/ToggleSwitch.tsx",
    "file": "src/components/ToggleSwitch/ToggleSwitch.tsx",
    "lang": "tsx",
    "lines": 84,
    "code": "import React from 'react';\nimport uniqid from 'uniqid';\nimport cx from 'classnames';\n\nexport type ToggleSwitchTheme = 'default' | 'blue';\n\nexport interface ToggleSwitchProps {\n  id?: string;\n  name?: string;\n  defaultChecked?: boolean;\n  checked?: boolean;\n  readOnly?: boolean;\n  theme?: ToggleSwitchTheme;\n  isDisabled?: boolean;\n  primaryLabel?: string;\n  secondaryLabel?: string;\n  instructionalText?: string;\n  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;\n}\n\nconst ToggleSwitch = React.forwardRef(\n  (\n    {\n      id,\n      name,\n      defaultChecked,\n      checked,\n      theme = 'default',\n      isDisabled,\n      readOnly,\n      primaryLabel,\n      secondaryLabel,\n      instructionalText,\n      onChange,\n    }: ToggleSwitchProps,\n    ref: React.Ref<HTMLInputElement>\n  ): React.ReactElement => {\n    const idRef = React.useRef(id || uniqid());\n\n    return (\n      <div>\n        <label\n          htmlFor={idRef.current}\n          className={cx('toggle-button', `toggle-button--${theme}`, {\n            [`toggle-button--disabled`]: isDisabled,\n          })}\n        >\n          {primaryLabel && (\n            <span className=\"toggle-button__text toggle-button__text--primary toggle-button__text--align-top\">\n              {primaryLabel}\n            </span>\n          )}\n          <input\n            ref={ref}\n            id={idRef.current}\n            type=\"checkbox\"\n            name={name}\n            defaultChecked={defaultChecked}\n            checked={checked}\n            disabled={isDisabled}"
  },
  {
    "name": "Toolbar",
    "label": "Toolbar",
    "dir": "src/components/Toolbar/Toolbar.tsx",
    "file": "src/components/Toolbar/Toolbar.tsx",
    "lang": "tsx",
    "lines": 79,
    "code": "import React, { useState } from 'react';\nimport cx from 'classnames';\n\nimport { StaticIcon, IconSize } from '../Icon';\n\nimport { ItemsWrapper } from './components/ItemsWrapper';\nimport type { Item, Items } from './types';\nimport CollapseAndActionToolBar from './components/CollapseAndActionToolbar';\n\nimport './Toolbar.scss';\n\nexport type ToolbarProps = {\n  items: Items;\n  id?: string;\n  movable?: boolean;\n  fullWidth?: boolean;\n  showLabel?: boolean;\n  minimize?: boolean;\n  vertical?: boolean;\n  addAction?: boolean;\n  collapseAction?: boolean;\n  onItemSelected?: (item: Item) => void;\n};\n\n// Main component of Toolbar\nconst Toolbar = React.forwardRef<HTMLDivElement, ToolbarProps>(\n  (\n    { id, items: icons, movable, fullWidth, showLabel, minimize, vertical, onItemSelected, addAction, collapseAction },\n    ref\n  ) => {\n    // This state is used to know which Icon is currently hovered on by the user\n    const [selectedIcon, setSelectedIcon] = useState<Item | undefined>();\n\n    const onUpdateSelectedIcon = (item: Item | undefined) => {\n      if (selectedIcon !== item) {\n        setSelectedIcon(item);\n      } else {\n        setSelectedIcon(undefined);\n      }\n    };\n\n    return (\n      <div\n        id={id}\n        className={cx('toolbar', {\n          'u--1/1': fullWidth,\n          'toolbar--minimize u-pr----': minimize,\n          'toolbar--vertical flex--col': vertical,\n        })}\n        onMouseLeave={() => {\n          onUpdateSelectedIcon(undefined);\n        }}\n        ref={ref}\n      >\n        {movable ? (\n          <button aria-label=\"Grab here to move the toolbar\" aria-controls=\"main-toolbar\" className=\"toolbar__handle\">\n            <StaticIcon name=\"grab-move-panel-vertical\" size={16 as IconSize} />\n          </button>\n        ) : undefined}\n        <ul className=\"toolbar__list\">"
  },
  {
    "name": "Tooltip",
    "label": "Tooltip",
    "dir": "src/components/Tooltip/Tooltip.tsx",
    "file": "src/components/Tooltip/Tooltip.tsx",
    "lang": "tsx",
    "lines": 28,
    "code": "import { CustomElementProps, CustomElement, SlotElement } from '../../hooks/useCustomElement';\nimport createCustomElementWrap from '../../hooks/createCustomElementWrap';\n\nexport type Orientation = 'right' | 'left' | 'bottom' | 'top';\n\nexport interface TooltipProps extends CustomElementProps {\n  appendTo?: HTMLElement | string;\n  content: string;\n  isAutoOrientation?: boolean;\n  orientation?: Orientation;\n  positionStrategy?: 'absolute' | 'fixed';\n  showTooltip?: boolean;\n  target?: HTMLElement | string;\n  targetSlot?: SlotElement;\n  width?: string;\n\n  onOpen?: () => void;\n  onClose?: () => void;\n}\n\nexport type TooltipCustomElement = CustomElement<TooltipProps, 'onOpen' | 'onClose'> & {\n  open: () => void;\n  close: () => void;\n};\n\nconst Tooltip = createCustomElementWrap<TooltipProps>('eds-tooltip');\nexport default Tooltip;\n"
  },
  {
    "name": "Tree",
    "label": "Tree",
    "dir": "src/components/Tree/Tree.tsx",
    "file": "src/components/Tree/Tree.tsx",
    "lang": "tsx",
    "lines": 34,
    "code": "import { CustomElementProps, CustomElement } from '../../hooks/useCustomElement';\nimport createCustomElementWrap from '../../hooks/createCustomElementWrap';\n\nexport interface TreeNodeProps {\n  name: string;\n  children?: TreeNodeProps[];\n  meta?: string;\n  readonly isSelected?: boolean;\n}\n\nexport type NodeSelectedEvent = CustomEvent<TreeNode>;\n\nexport interface TreeProps extends CustomElementProps {\n  nodes: TreeNodeProps[];\n  useIcons?: boolean;\n  onNodeSelected?: (node: NodeSelectedEvent['detail'], event: NodeSelectedEvent) => void;\n}\n\nexport interface TreeNode extends Omit<TreeNodeProps, 'children'> {\n  children?: TreeNode[];\n  readonly isOpen: boolean;\n  readonly isSelected: boolean;\n}\n\nexport type TreeCustomElement = CustomElement<TreeProps, 'onNodeSelected'> & {\n  readonly selectedNodes?: TreeNode[];\n  collapseAllNodes: () => void;\n  expandAllNodes: () => void;\n  selectItem: () => void;\n};\n\nconst Tree = createCustomElementWrap<TreeProps>('eds-tree');\nexport default Tree;\n"
  },
  {
    "name": "DefectHighlight",
    "label": "DefectHighlight",
    "dir": "src/storybook/components/DefectHighlight/DefectHighlight.tsx",
    "file": "src/storybook/components/DefectHighlight/DefectHighlight.tsx",
    "lang": "tsx",
    "lines": 74,
    "code": "import React, { useState, ReactElement } from 'react';\nimport ActionButton from '../../../components/ActionButton';\nimport SystemNotification, { SystemNotificationProps } from '../../../components/SystemNotification';\n\n/**\n * This component is used to highlight defects on eds-react. It is built with the SystemNotification component\n * as well as the ActionButton component.\n */\nexport interface DefectHighlightProps {\n  level: 'low' | 'medium' | 'high';\n  title: string;\n  description: string;\n  /**\n   * Set a function to highlight the defect.\n   * @prop {function} onActivate function to activate the defect on the component and return a function which will revert the changes.\n   */\n  onActivate?: () => (() => void) | void;\n}\n\nconst typeMap: Record<DefectHighlightProps['level'], SystemNotificationProps['type']> = {\n  low: 'low-severity-acknowledged',\n  medium: 'moderate-severity-acknowledged',\n  high: 'high-severity-acknowledged',\n};\n\nconst DefectHighlight = ({\n  level,\n  title,\n  description,\n  onActivate,\n  children,\n}: React.PropsWithChildren<DefectHighlightProps>) => {\n  const hasActivateFunction = typeof onActivate === 'function';\n  const [isActivated, setIsActivated] = React.useState(false);\n  const [deactivateFn, setDeactivateFn] = React.useState<(() => void) | undefined>(undefined);\n  const haveDeactivateFunction = typeof deactivateFn === 'function';\n  const [remountTracker, setRemountTracker] = useState(0);\n\n  const isActionable = (hasActivateFunction && !isActivated) || haveDeactivateFunction;\n\n  const handleActivation = React.useCallback(() => {\n    if (hasActivateFunction) {\n      setDeactivateFn(() => onActivate());\n      setIsActivated(true);\n    }\n  }, [onActivate, hasActivateFunction]);\n\n  const handleDeactivation = React.useCallback(() => {\n    if (haveDeactivateFunction) {\n      if (deactivateFn !== undefined) deactivateFn();\n      setDeactivateFn(undefined);\n      setIsActivated(false);\n      setRemountTracker(() => remountTracker + 1);\n    }\n  }, [deactivateFn, setRemountTracker, setDeactivateFn, setIsActivated, haveDeactivateFunction, remountTracker]);\n\n  return (\n    <>\n      <SystemNotification type={typeMap[level]} headingText={title} descriptionText={description} hideCloseIcon>\n        <div slot=\"heading-utilities\" className=\"flex flex--col flex--middle\">"
  },
  {
    "name": "extractVersions.js",
    "label": "extractVersions",
    "dir": "scripts/extractVersions.js",
    "file": "scripts/extractVersions.js",
    "lang": "js",
    "lines": 14,
    "code": "const fs = require('fs');\n\ntry {\n  const data = fs.readFileSync('package-lock.json');\n  const packageJson = JSON.parse(data.toString());\n\n  fs.writeFileSync(\n    'versions.js',\n    `export default { eds: '${packageJson.dependencies['@internal-ux/eds'].version}', edsReact: '${packageJson.version}' }`\n  );\n} catch (err) {\n  throw err;\n}\n"
  },
  {
    "name": "filterFiles.js",
    "label": "文件管理",
    "dir": "scripts/filterFiles.js",
    "file": "scripts/filterFiles.js",
    "lang": "js",
    "lines": 14,
    "code": "const path = require('path');\nconst fs = require('fs');\n\nconst filterFiles = (dirPath, exclusionPattern, basePath = '') => {\n  const files = [];\n  for (const file of fs.readdirSync(dirPath)) {\n    if (fs.lstatSync(path.join(dirPath, file)).isFile() && (!exclusionPattern || !file.match(exclusionPattern)))\n      files.push(path.join(basePath, file));\n  }\n  return files;\n};\n\nmodule.exports = filterFiles;\n"
  },
  {
    "name": "CONTRIBUTING.md",
    "label": "CONTRIBUTING（文档）",
    "dir": "CONTRIBUTING.md",
    "file": "CONTRIBUTING.md",
    "lang": "text",
    "lines": 255,
    "code": "# What is the right time to update EDS React ?\n\nEDS React should start being updated as soon as the code freeze process begins. Some changes could still happen between the code freeze and this final demo so stay aware of the current release's `release/candidate` branches all the way until eds' new version release.\n\nThe EDS React update's `release/candidate` branch should be ready following the sprint's final demo as long as no more changes are expected. Otherwise, you'll have to wait for these changes to be merged in their appropriate `release/candidate` branch and then, if needed, update EDS React accordingly.\n\n# New component basics\n\nEach EDS React component has its own folder in the project. These folders contain all the code needed for CSS Only and EDS wrapped webcomponents.\n\nA component's folder should always look like this and have :\n\n```\n├── tests\n| └── MyComponent.test.tsx\n├── index.ts\n├── MyComponent.tsx\n└── MyComponent.stories.tsx\n```\n\n- A `.tsx` main file where the component is implemented/wrapped\n- An `index.ts` file which exports everything from the component\n- A `.stories.tsx` file where the component is showcased\n- A `tests` folder which will contain the test files (for CSS-Only components)\n- Possibly a `components` subfolder in case the component needs to be broken down into several subcomponents.\n\nDepending on the situation, there could be more or less files.\n\n- If the component has an EDS wrapped version, this version should be the main file named `MyComponent.tsx`\n- If the component only has a CSS-Only implementation, this version should be the main file named `MyComponent.tsx`\n- If the component has both EDS wrapped and implemented versions, the wrapped version's file will be named `MyComponent.js` and the implemented version one `MyComponent.component.tsx`. In this case, there will be one story for each version in the `.stories.tsx` file\n\nEDS React uses Storybook to demonstrate its components. So each new component has its own story. When you're developing the new component, please create the corresponding story in the same folder.\n\nAlso, don't forget to export the component in `src/index.ts` or new hooks in `hook.ts`.\n\n# Implement CSS-Only components\n\nBy implementing CSS-Only components, you provide EDS React with new highly-typed and customizable EDS components. This helps our team to fit our customers' needs more easily.\n\n## Step 1: Carefully Read EDS \"Usage Patterns & Guidelines\"\n\nOn the [EDS Website](https://edisondesignsystem.com/), go to the component's page you wish to implement and navigate to the \"Usage Patterns & Guidelines \" tab. In this section of the EDS component's doc, you'll find every specification that is required for the component to match EDS' requirements. Make sure to follow these carefully during your implementation.\n\n## Step 2: Look at the \"Component Code\" tab (if available)\n\nThis will allow you to take in account and test every behaviour and prop the React Component should implement as well as its documentation.\nNote that in some cases, there are no such tab for EDS' CSS-Only components.\n\n## Step 3: Get the component's code\n\nIn the \"CSS Only Code\" tab, click the Caret Down icon from the \"Code\" section. This code is what your component's HTML should look like. This code also includes the EDS CSS classes the new component should use. In most cases, those classes are already included in EDS React, but if you see they are not, simply add a `.scss` file (always named after your component) and import the EDS component's style.\n\nIn `Scheduler.scss`, this would look more or less like this :\n\n```\n@import '~@internal-ux/eds-scheduler/scss/scheduler';\n```\n\n## Step 4: Implement, Test, Create the story"
  },
  {
    "name": "TESTING.md",
    "label": "TESTING（文档）",
    "dir": "TESTING.md",
    "file": "TESTING.md",
    "lang": "text",
    "lines": 85,
    "code": "# Testing\n\nIn EDS React, we aim to produce a fully tested code and to reach 100% code coverage.\n\nTo do so, we use [Vitest](https://vitest.dev/) which is a testing framework based on Jest and optimized for Vite.\n\n## Writing tests\n\nA test file often looks like this :\n\n```tsx\nimport React from 'react';\nimport MyComponent from '../MyComponent';\n\ndescribe('My Component tests', () => {\n  it('should exist', () => {\n    expect(MyComponent).not.toBeNull();\n  });\n});\n```\n\nIn this sample, there are 3 essential keywords :\n\n- `describe` represents the declaration of a set/collection of tests. It can be useful to separate your tests in different categories.\n- `it` represents a single test with its description. As you can see, it is kind of the start of your test message. In EDS React we start all our tests messages by 'should'.\n- `expect` represents the assertion that must be fulfilled so the test is considered as passed.\n\nAnother important feature is mocking functions. This is useful when your component expects a callback function, and you want to test if it has been called properly.\n\nWe'll see how to use them in the next section.\n\nTo declare a mock function :\n\n```tsx\nconst myMockFunction = fn();\n```\n\n> You can find all the documentation you need to go further on [Jest API's doc](https://jestjs.io/docs/api).\n\n## React Testing Library\n\nTo have React-specific tests, we use the [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/). This library provides some tools to test React components and React-specific features such as event triggering and React components rendering.\n\n```tsx\nimport { render, fireEvent } from '@testing-library/react';\n\n// ...\n\nit('should be clickable', () => {\n  const myMockFunction = fn();\n  const { container, getByTestId } = render(<MyComponent data-testid=\"myComponent\" onClick={myMockFunction} />);\n  const button = container.querySelector('#myButton');\n  fireEvent.click(button);\n  expect(myMockFunction).toHaveBeenCalledOnce();\n});\n```\n\nAs you can see, in this example we render a React component with the `render()` function. This function will provide us with a `container` variable (among other variables and utils methods), which is a DOM element on which you can query whatever you want. This function also returns other ways of selecting elements, in this example `getByTestId` allows selection on the `data-testid` attribute by using `getByTestId('myComponent')`. It provides even more selection variables/methods such as `getByText()`, `getByRole()` etc. that are detailed [here](https://testing-library.com/docs/queries/about/).\n\nWe also create a mock function that we pass to our component's `onClick` prop. By using `fireEvent.click(button)` we trigger a click event on our button, and as a result, we expect our function to have been called exactly once with the `toHaveBeenCalledOnce` method."
  },
  {
    "name": "changelog.md",
    "label": "changelog（文档）",
    "dir": "changelog.md",
    "file": "changelog.md",
    "lang": "text",
    "lines": 143,
    "code": "# Release Notes\n\n## [1.12.0] - 2022-09-26\n\n- feat: EDS React update of 1.12.0\n- feat: import now EDS components\n\n## [1.11.2] - 2022-09-07\n\n- Feature/update 1.11.2 (#345)\n- fix: list onSelectionChanged should be optional (#344)\n- feat: add info about update timing in contributing.md (#328)\n\n## [1.11.1] - 2022-08-22\n\n- Update types and icons to match EDS 1.11.1\n\n## [1.11.0] - 2022-07-22\n\n- feat: add new icons (#322)\n- feat: EDS React update of 1.11.0 (#321)\n- fix: add exports case for src and lib (#308)\n\n## [1.10.5] - 2022-06-17\n\n- Update types and icons to match EDS 1.10.5\n- fix: update class to apply action button styling on pagination icon … (#305)\n\n## [1.10.4] - 2022-06-02\n\n- Update types and icons to match EDS 1.10.4\n\n## [1.10.3] - 2022-05-16\n\n**BREAKING CHANGES** :\nIf you're using EDS React through \"@internal-ux/eds-react\" import, the following types have been renamed:\n\n- DateRange's `DateChangedEvent` has been renamed as `DateRangeDateChangedEvent`\n- MultiSelect's `ChangeEvent` has been renamed as `MultiSelectChangedEvent`\n- Search's `ChangeEvent` has been renamed as `SearchChangeEvent`\n- SideNav's `ItemSelectedEvent` has been renamed as `SideNavItemSelectedEvent`\n- Spinbox's `ValueChangedEvent` has been renamed as `SpinboxValueChangedEvent`\n- Textarea's `ValueEvent` has been renamed as `TextareaValueEvent`\n- TimePicker's `ErrorEvent` has been renamed as `TimePickerErrorEvent`\n\n_Other changes :_\n\n- Update types and icons to match EDS 1.10.3\n- feat: implement React Menu component\n- feat: integrate React Menu in React Tabs\n- feat: import all types from root file\n- feat: add React Form Hook examples\n- feat: improve Datagrid typing\n- feat: add EDS React example project\n- fix: remove test files from bundle\n- fix: lighten EDS React bundle\n- fix: NotificationQueue story crash\n- fix: Icon centering in ActionButton\n- internal changes :\n  - feat: add NotificationQueue test coverage"
  }
]

export default PROJECT_SOURCES
