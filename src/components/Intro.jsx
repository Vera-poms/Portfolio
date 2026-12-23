import { Box, Flex, Grid, GridItem, Text } from "@chakra-ui/react"
import { colors, textStyles } from "./tokens"

function Intro() {
  return (
    <Box as="section" id="about" bg={colors.pureWhite}>
      <Grid
        maxW="1200px"
        mx="auto"
        px={{ base: 4, md: 8 }}
        py={{ base: "40px", md: "64px" }}
        templateColumns={{ base: "1fr", md: "repeat(12, 1fr)" }}
        gap={{ base: 4, md: 8 }}
        alignItems="start"
      >
        <GridItem colSpan={{ base: 1, md: 4 }}>
          <Flex direction="column" gap={2}>
            <Text {...textStyles.labelSm} color={colors.secondary}>
              INTRODUCTION
            </Text>
            <Box as="h2" {...textStyles.headlineLg} color={colors.pureBlack}>
              About Me
            </Box>
          </Flex>
        </GridItem>

        <GridItem colSpan={{ base: 1, md: 8 }}>
          <Flex direction="column" gap={4}>
            <Text {...textStyles.bodyMd} color={colors.pureBlack} maxW="760px">
              I am Vera Ama Pomaa, a Full-Stack Web Developer who enjoys turning
              ideas into reliable, production-ready web applications. I work across
              React, Next.js, and TypeScript on the frontend, and FastAPI on the
              backend, building secure REST APIs, responsive interfaces, and
              internal tools that solve real business problems — currently shipping
              and maintaining systems for financial transaction processing and
              multi-marketplace e-commerce reporting.
            </Text>

            <Text {...textStyles.bodyMd} color={colors.onSurfaceVariant} maxW="760px">
              I am comfortable owning a feature end-to-end within Azure and Azure
              DevOps environments — from speaking directly with customers to align
              on requirements, to deploying and supporting it in production with a
              security-first DevSecOps mindset. I also use AI-assisted workflows to
              move faster across the stack: building quick artifacts to validate
              requirements early, writing and running tests, and troubleshooting
              bugs in CI pipelines. I care about clean, maintainable code and clear
              communication, and I am always looking to pick up new tools and ideas
              along the way.
            </Text>
          </Flex>
        </GridItem>
      </Grid>
    </Box>
  )
}

export default Intro