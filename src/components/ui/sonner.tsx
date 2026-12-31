import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from 'lucide-react'
import { Toaster as Sonner, type ToasterProps } from 'sonner'

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="light"
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4 text-olive" />,
        info: <InfoIcon className="size-4 text-amber" />,
        warning: <TriangleAlertIcon className="size-4 text-clay" />,
        error: <OctagonXIcon className="size-4 text-destructive" />,
        loading: <Loader2Icon className="size-4 animate-spin text-amber" />,
      }}
      style={
        {
          '--normal-bg': '#fbf6ee',
          '--normal-text': '#1f1712',
          '--normal-border': 'rgba(58, 39, 25, 0.2)',
          '--border-radius': '1rem',
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster }
