import type { Meta, StoryObj } from '@storybook/react';
import * as icons from './DesignIcons';
import { DownloadIcon } from './DownloadIcon';

const meta = {
  title: 'Icons/Design',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;

const catalog = {
  'account-multiple': icons.AccountMultipleIcon,
  'add_circle': icons.AddCircleIcon,
  'adjust': icons.AdjustIcon,
  'alert-circle': icons.ErrorIcon,
  'archive-arrow-down': icons.ArchiveArrowDownIcon,
  'archive-arrow-up': icons.ArchiveArrowUpIcon,
  'archive-check': icons.ArchiveCheckIcon,
  'arrow-down': icons.ArrowDownIcon,
  'arrow-left': icons.ArrowLeftIcon,
  'arrow-right': icons.ArrowRightIcon,
  'arrow-up': icons.ArrowUpIcon,
  'autorenew': icons.AutorenewIcon,
  'book-open-blank-variant': icons.BookIcon,
  'calendar-month': icons.CalendarMonthIcon,
  'calendar-today': icons.CalendarTodayIcon,
  'check': icons.CheckIcon,
  'check-bold': icons.CheckBoldIcon,
  'checkbox-marked-circle': icons.SuccessIcon,
  'chevron-down': icons.ChevronDownIcon,
  'chevron-left': icons.ChevronLeftIcon,
  'chevron-right': icons.ChevronRightIcon,
  'chevron-up': icons.ChevronUpIcon,
  'clock-time-eight-outline': icons.ClockTimeEightOutlineIcon,
  'close_black': icons.CloseIcon,
  'cog': icons.CogIcon,
  'content_copy': icons.CopyIcon,
  'doctor': icons.DoctorIcon,
  'domain': icons.DomainIcon,
  'dots-vertical': icons.DotsVerticalIcon,
  'download': DownloadIcon,
  'drag-vertical': icons.DragVerticalIcon,
  'eye': icons.EyeIcon,
  'file-chart': icons.FileChartIcon,
  'file-document-alert': icons.FileDocumentAlertIcon,
  'filter': icons.FilterIcon,
  'health-and-safety': icons.HealthAndSafetyIcon,
  'information': icons.InfoIcon,
  'loading': icons.LoadingIcon,
  'magnify': icons.MagnifyIcon,
  'map-marker': icons.MapMarkerIcon,
  'menu-down': icons.MenuDownIcon,
  'menu-up': icons.MenuUpIcon,
  'open-in-new': icons.OpenInNewIcon,
  'pencil': icons.EditIcon,
  'pill': icons.PillIcon,
  'printer-pos': icons.PrinterPosIcon,
  'remove_circle': icons.RemoveCircleIcon,
  'room': icons.RoomIcon,
  'swap-vertical': icons.SwapVerticalIcon,
  'trash-can': icons.TrashCanIcon,
  'upload': icons.UploadIcon,
};

export const Gallery: StoryObj<typeof meta> = {
  render: () => (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(188px, 1fr))',
      gap: 24,
    }}>
      {Object.entries(catalog).map(([name, Icon]) => (
        <div key={name} style={{ display: 'grid', gap: 8 }}>
          <Icon width={24} height={24} />
          <code>{name}</code>
        </div>
      ))}
    </div>
  ),
};
