// Design tokens — Vera Ama Pomaa Portfolio
// Purple-to-pink gradient spectrum + black/white editorial typography.
// Import these into any component instead of hardcoding hex values or fonts,
// so the whole app stays in sync with one source of truth.

export const colors = {
  pureBlack: "#000000",
  pureWhite: "#FFFFFF",
  primary: "#630ED4",
  primaryContainer: "#7C3AED",
  secondary: "#B5005D",
  secondaryContainer: "#DA2676",
  surface: "#FFFFFF",
  surfaceContainerLow: "#F9F1FF",
  surfaceContainer: "#F3EBFA",
  surfaceContainerHigh: "#EDE5F4",
  onSurfaceVariant: "#332E3E",
  outline: "#7B7487",
  outlineVariant: "#CCC3D8",
}

// Chakra v3 gradient props: bgGradient="to-r" + gradientFrom / gradientTo
export const gradientProps = {
  bgGradient: "to-r",
  gradientFrom: colors.primary,
  gradientTo: colors.secondaryContainer,
}

export const heroGradientProps = {
  bgGradient: "to-br",
  gradientFrom: colors.primary,
  gradientVia: colors.primaryContainer,
  gradientTo: colors.secondaryContainer,
}

export const fonts = {
  display: "'Playfair Display', serif", // headlines, hero type
  body: "'Raleway', sans-serif", // body copy, nav, buttons
  mono: "'Spline Sans Mono', monospace", // small meta / eyebrow labels
}

// Reusable type presets matching the design system's scale
export const textStyles = {
  displayLgMobile: {
    fontFamily: fonts.display,
    fontSize: { base: "32px", md: "56px" },
    fontWeight: "700",
    lineHeight: { base: "38px", md: "64px" },
    letterSpacing: { base: "-0.25px", md: "-0.5px" },
  },
  headlineLg: {
    fontFamily: fonts.display,
    fontSize: { base: "28px", md: "36px" },
    fontWeight: "700",
    lineHeight: { base: "34px", md: "44px" },
    letterSpacing: "-0.2px",
  },
  headlineMd: {
    fontFamily: fonts.display,
    fontSize: { base: "19px", md: "24px" },
    fontWeight: "700",
    lineHeight: "32px",
  },
  titleLg: { fontFamily: fonts.body, fontSize: "20px", fontWeight: "700", lineHeight: "28px" },
  titleMd: { fontFamily: fonts.body, fontSize: "16px", fontWeight: "700", lineHeight: "24px" },
  bodyLg: { fontFamily: fonts.body, fontSize: "18px", fontWeight: "400", lineHeight: "28px" },
  bodyMd: { fontFamily: fonts.body, fontSize: "15px", fontWeight: "400", lineHeight: "24px" },
  labelLg: {
    fontFamily: fonts.body,
    fontSize: "14px",
    fontWeight: "600",
    lineHeight: "20px",
    letterSpacing: "0.2px",
  },
  labelSm: {
    fontFamily: fonts.mono,
    fontSize: "12px",
    fontWeight: "500",
    lineHeight: "16px",
    letterSpacing: "0.4px",
  },
}