import { Box, Flex, Grid, GridItem, Text } from "@chakra-ui/react"
import { Code2, Palette, Braces, Boxes } from "lucide-react"
import { colors, textStyles } from "./tokens"

// Chip with gradient fill + icon — for the headline, best-known technologies
function GradientChip({ icon: Icon, label }) {
  return (
    <Flex
      align="center"
      gap={2}
      px={4}
      py={2}
      borderRadius="full"
      bgGradient="to-r"
      gradientFrom={colors.primary}
      gradientTo={colors.secondaryContainer}
      color={colors.pureWhite}
      {...textStyles.labelLg}
    >
      <Icon size={16} />
      {label}
    </Flex>
  )
}

// Plain outlined chip — for the remaining proficient stack
function OutlineChip({ label }) {
  return (
    <Box
      px={4}
      py={2}
      borderRadius="full"
      bg={colors.surfaceContainerLow}
      border="1px solid"
      borderColor={colors.outlineVariant}
      color={colors.pureBlack}
      {...textStyles.labelLg}
    >
      {label}
    </Box>
  )
}

const proficientGradient = [
  { icon: Code2, label: "HTML5" },
  { icon: Palette, label: "CSS3" },
  { icon: Braces, label: "JavaScript" },
  { icon: Boxes, label: "React" },
]

const proficientOutline = [
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Bootstrap",
  "Sass",
  "FastAPI",
  "Chakra UI",
  "Python",
]

const learning = [
  { label: "React Native", bg: colors.primary },
  // { label: "Python", bg: colors.secondaryContainer },
  { label: "Expo", bg: colors.pureWhite, light: true },
]

function Skills() {
  return (
    <Box
      as="section"
      id="skills"
      bg={colors.surfaceContainerLow}
      borderTop="1px solid"
      borderBottom="1px solid"
      borderColor={colors.outlineVariant}
    >
      <Box
        maxW="1200px"
        mx="auto"
        py={{ base: "40px", md: "64px" }}
        px={{ base: 4, md: 8 }}
      >
        <Flex direction="column" gap={1} mb={{ base: 6, md: 8 }}>
          <Text {...textStyles.labelSm} color={colors.primary}>
            TECHNICAL STACK
          </Text>
          <Box as="h2" {...textStyles.headlineLg} color={colors.pureBlack}>
            Skills Showcase
          </Box>
        </Flex>

        <Grid
          templateColumns={{ base: "1fr", md: "repeat(12, 1fr)" }}
          gap={{ base: 6, md: 8 }}
        >
          {/* Proficient — 8 cols on desktop */}
          <GridItem colSpan={{ base: 1, md: 8 }}>
            <Box
              h="full"
              p={{ base: 4, md: 6 }}
              borderRadius="16px"
              bg={colors.pureWhite}
              border="1px solid"
              borderColor={colors.outlineVariant}
            >
              <Box as="h3" {...textStyles.titleMd} color={colors.pureBlack} mb={4}>
                Proficient In
              </Box>
              <Flex wrap="wrap" gap={3}>
                {proficientGradient.map((item) => (
                  <GradientChip key={item.label} icon={item.icon} label={item.label} />
                ))}
                {proficientOutline.map((label) => (
                  <OutlineChip key={label} label={label} />
                ))}
              </Flex>
            </Box>
          </GridItem>

          {/* Learning — 4 cols on desktop */}
          <GridItem colSpan={{ base: 1, md: 3 }}>
            <Box h="full" p={{ base: 4, md: 6 }} borderRadius="16px" bg={colors.pureBlack}>
              <Box as="h3" {...textStyles.titleMd} color={colors.pureWhite} mb={4}>
                Currently Learning
              </Box>
              <Flex wrap="wrap" gap={3}>
                {learning.map((item) => (
                  <Box
                    key={item.label}
                    px={4}
                    py={2}
                    borderRadius="full"
                    bg={item.bg}
                    color={item.light ? colors.pureBlack : colors.pureWhite}
                    {...textStyles.labelLg}
                  >
                    {item.label}
                  </Box>
                ))}
              </Flex>
            </Box>
          </GridItem>
        </Grid>
      </Box>
    </Box>
  )
}

export default Skills