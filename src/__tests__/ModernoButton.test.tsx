import React from "react"
import { ModernoButton } from "../ModernoButton"

describe("ModernoButton", () => {
  test("renderiza botón primario por defecto", () => {
    const { baseContainer } = render(<ModernoButton>Hola</ModernoButton>)
    const button = baseContainer.querySelector("button")
    expect(button).toBeInTheDocument()
    expect(button?.textContent).toBe("Hola")
  })

  test("acepta prop de variant", () => {
    const { baseContainer } = render(
      <ModernoButton variant="primary">Primario</ModernoButton>
    )
    expect(baseContainer.querySelector("button")?.className).toContain(
      "bg-[var(--moderno-accent-strong)]"
    )
  })

  test("acepta prop de href como enlace", () => {
    const { baseContainer } = render(
      <ModernoButton href="/test">Enlace</ModernoButton>
    )
    const link = baseContainer.querySelector("a")
    expect(link).toBeInTheDocument()
    expect(link?.getAttribute("href")).toBe("/test")
  })

  test("aplica clase de tamaño", () => {
    const { baseContainer } = render(
      <ModernoButton size="lg">Grande</ModernoButton>
    )
    expect(baseContainer.querySelector("button")?.className).toContain("h-12")
  })
})