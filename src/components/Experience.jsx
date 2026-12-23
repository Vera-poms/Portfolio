import { Box, Flex, SimpleGrid, Text } from "@chakra-ui/react"
import { colors, textStyles } from "./tokens"

function ExperienceCard({ title, meta, metaColor, children }) {
  return (
    <Flex
      h="full"
      direction="column"
      gap={3}
      p={{ base: 4, md: 6 }}
      borderRadius="16px"
      bg={colors.surfaceContainerLow}
      border="1px solid"
      borderColor={colors.outlineVariant}
    >
      <Flex direction="column" gap={1}>
        <Box as="h3" {...textStyles.titleLg} color={colors.pureBlack}>
          {title}
        </Box>
        <Text {...textStyles.labelSm} color={metaColor}>
          {meta}
        </Text>
      </Flex>
      <Text {...textStyles.bodyMd} color={colors.pureBlack}>
        {children}
      </Text>
    </Flex>
  )
}

function Experience() {
  return (
    <Box as="section" id="experience">
      <Box
        maxW="1200px"
        mx="auto"
        py={{ base: "40px", md: "64px" }}
        px={{ base: 4, md: 8 }}
      >
        <Flex direction="column" gap={1} mb={{ base: 6, md: 8 }}>
          <Text {...textStyles.labelSm} color={colors.secondary}>
            CAREER FOCUS
          </Text>
          <Box as="h2" {...textStyles.headlineLg} color={colors.pureBlack}>
            Experience
          </Box>
        </Flex>

        <SimpleGrid columns={{ base: 1, md: 2 }} gap={{ base: 4, md: 6 }}>
          <ExperienceCard
            title="Front-End Developer"
            meta="React • TypeScript • Tailwind CSS • Netlify"
            metaColor={colors.primary}
          >
            As a Frontend Web Developer, I design and build responsive,
            user-focused web applications with React and modern CSS frameworks
            like Tailwind CSS. My experience includes developing e-commerce
            prototypes with product catalogs, cart and checkout flows, and
            creating interactive platforms such as a nested comments system. I
            focus on clean UI design, full CRUD functionality, mobile-first
            responsiveness, and seamless deployment with Netlify, showcasing
            end-to-end project ownership from development to hosting.
          </ExperienceCard>

          <ExperienceCard
            title="Back-End Developer"
            meta="FastAPI • MongoDB • REST APIs • JWT Auth"
            metaColor={colors.secondary}
          >
            As a Backend Developer, I build secure and scalable APIs with
            FastAPI and MongoDB. My experience includes implementing JWT
            authentication with role-based access control, designing and
            documenting RESTful endpoints, and ensuring seamless integration
            with frontend applications. I focus on data security, API
            usability, and efficient storage/retrieval systems, delivering
            backend solutions that support reliable and dynamic web
            applications.
          </ExperienceCard>
        </SimpleGrid>
      </Box>
    </Box>
  )
}

export default Experience