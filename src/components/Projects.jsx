import { Box, Flex, Image, Text, Link, SimpleGrid } from "@chakra-ui/react"
import { ArrowRight } from "lucide-react"
import { colors, textStyles } from "./tokens"


const projects = [
  {
    title: "Advert Management API",
    image: "./src/assets/images/advert-management-platform-api.onrender.com_docs.png",
    meta: "FastAPI • MongoDB • JWT",
    metaColor: colors.primary,
    description:
      "Built a fully functioning API using FastAPI and MongoDB to manage advertisement storage and retrieval for homepage display. Implemented JWT authentication with role-based access control to secure advert creation, editing, and deletion. Designed and documented RESTful endpoints to improve API usability and support seamless frontend integration.",
    url: "https://advert-management-platform-api.onrender.com/docs",
  },
  {
    title: "Interactive Comments Section Page",
    image: "./src/assets/images/desktop-view.png",
    meta: "React • TypeScript • Tailwind CSS",
    metaColor: colors.secondary,
    description:
      "Built a feature-rich comments system with React, TypeScript, and TailwindCSS. Supports nested replies, voting, editing, and deletion, with persistent state via localStorage. Designed with modular components, responsive layouts, and smooth interactions for consistent performance on all screen sizes.",
    url: "https://vera-poms.github.io/interactive-comments-section/",
  },
  {
    title: "A Sneaker Sales Page",
    image: "./src/assets/images/my_desktop_screenshot.png",
    meta: "HTML5 • Tailwind CSS • JavaScript",
    metaColor: colors.primary,
    description:
      "Created a mobile-first product page using HTML5, CSS (Flexbox & Grid), TailwindCSS, and JavaScript. Includes lightbox gallery, thumbnail navigation, cart functionality, and optimized assets for fast load times. Designed for usability, responsiveness, and engaging shopping experiences across devices.",
    url: "https://vera-poms.github.io/ecommerce-product-page-main/",
  },
]

function Projects() {
  return (
    <Box
      as="section"
      id="projects"
      bg={colors.surfaceContainerLow}
      borderTop="1px solid"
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
            SELECTED WORK
          </Text>
          <Box as="h2" {...textStyles.headlineLg} color={colors.pureBlack}>
            Project Gallery
          </Box>
        </Flex>

        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={6}>
          {projects.map((project) => (
            <Flex
              key={project.title}
              as="article"
              h="full"
              direction="column"
              justify="space-between"
              gap={4}
              p={{ base: 4, md: 6 }}
              borderRadius="16px"
              bg={colors.pureWhite}
              border="1px solid"
              borderColor={colors.outlineVariant}
            >
              <Flex direction="column" gap={4}>
                <Box
                  w="full"
                  h="176px"
                  borderRadius="8px"
                  overflow="hidden"
                  bg={colors.surfaceContainer}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    w="100%"
                    h="100%"
                    objectFit="cover"
                  />
                </Box>

                <Flex direction="column" gap={1}>
                  <Box as="h3" {...textStyles.titleLg} color={colors.pureBlack}>
                    {project.title}
                  </Box>
                  <Text {...textStyles.labelSm} color={project.metaColor}>
                    {project.meta}
                  </Text>
                </Flex>

                <Text {...textStyles.bodyMd} color={colors.pureBlack}>
                  {project.description}
                </Text>
              </Flex>

              <Box pt={2}>
                <Link
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  display="inline-flex"
                  alignItems="center"
                  justifyContent="center"
                  gap={2}
                  w={{ base: "full", md: "fit-content" }}
                  px={6}
                  py={2.5}
                  borderRadius="full"
                  bgGradient="to-r"
                  gradientFrom={colors.primary}
                  gradientTo={colors.secondaryContainer}
                  color={colors.pureWhite}
                  {...textStyles.labelLg}
                  _hover={{ textDecoration: "none", opacity: 0.9 }}
                >
                  See project
                  <ArrowRight size={18} />
                </Link>
              </Box>
            </Flex>
          ))}
        </SimpleGrid>
      </Box>
    </Box>
  )
}

export default Projects