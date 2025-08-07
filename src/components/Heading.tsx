import { memo } from "react"
import { CONTENT } from "../constants"

export const Heading = memo(() => {
  return (
    <div className="title">
      <h1>{CONTENT.title}</h1>
      <div className="title-underline" />
    </div>
  )
})
