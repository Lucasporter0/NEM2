
import { ComponentProps } from "react"
import { clsx } from "clsx"

export function Button({ className, as: Comp = "a", ...props }: ComponentProps<"a"> & { as?: any }) {
  return <Comp className={clsx("btn btn-primary", className)} {...props} />
}
