import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-xl border-2 border-black text-sm font-bold whitespace-nowrap transition-all outline-none select-none active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-yellow-300 text-black shadow-[3px_3px_0px_0px_#000] hover:bg-yellow-400",
        outline:
          "bg-white text-black shadow-[3px_3px_0px_0px_#000] hover:bg-neutral-100",
        secondary:
          "bg-cyan-200 text-black shadow-[3px_3px_0px_0px_#000] hover:bg-cyan-300",
        ghost:
          "border-transparent shadow-none hover:border-black hover:bg-neutral-100",
        destructive:
          "bg-rose-300 text-black shadow-[3px_3px_0px_0px_#000] hover:bg-rose-400",
        link: "border-transparent shadow-none text-black underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 gap-1.5 px-3.5",
        xs: "h-6 gap-1 px-2.5 text-xs shadow-[2px_2px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px]",
        sm: "h-8 gap-1 px-3 text-xs shadow-[2px_2px_0px_0px_#000] active:translate-x-[1.5px] active:translate-y-[1.5px]",
        lg: "h-11 gap-2 px-5 text-base shadow-[4px_4px_0px_0px_#000]",
        icon: "size-9 shadow-[2.5px_2.5px_0px_0px_#000]",
        "icon-xs": "size-6 text-xs shadow-[1.5px_1.5px_0px_0px_#000]",
        "icon-sm": "size-8 shadow-[2px_2px_0px_0px_#000]",
        "icon-lg": "size-11 shadow-[3px_3px_0px_0px_#000]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
