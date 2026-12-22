import {
  Box,
  Flex,
  Heading,
  Image,
  Text,
  Link,
  SimpleGrid,
} from "@chakra-ui/react"

const projects = [
  {
    title: "Advert Management API",
    image: "/images/advert-management-platform-api.onrender.com_docs.png",
    description:
      "Built a fully functioning API using FastAPI and MongoDB to manage advertisement storage and retrieval for homepage display. Implemented JWT authentication with role-based access control to secure advert creation, editing, and deletion. Designed and documented RESTful endpoints to improve API usability and support seamless frontend integration.",
    url: "https://advert-management-platform-api.onrender.com/docs",
  },
  {
    title: "Interactive Comments Section Page",
    image: "/images/desktop-view.png",
    description:
      "Built a feature-rich comments system with React, TypeScript, and TailwindCSS. Supports nested replies, voting, editing, and deletion, with persistent state via localStorage. Designed with modular components, responsive layouts, and smooth interactions for consistent performance on all screen sizes.",
    url: "https://interactivecommentsverapoms.netlify.app/",
  },
  {
    title: "A Sneaker Sales Page",
    image: "/images/my_desktop_screenshot.png",
    description:
      "Created a mobile-first product page using HTML5, CSS (Flexbox & Grid), TailwindCSS, and JavaScript. Includes lightbox gallery, thumbnail navigation, cart functionality, and optimized assets for fast load times. Designed for usability, responsiveness, and engaging shopping experiences across devices.",
    url: "https://ecommerce-product-page-vera.netlify.app/",
  },
]

function Projects() {
  return (
    <Box as="section" id="projects" py={4} px={{ base: 4, md: 6 }}>
      {/* Section Heading */}
      <Heading
        as="h1"
        fontFamily="Georgia, serif"
        fontSize={{ base: "25px", md: "30px" }}
        fontWeight="bold"
        textTransform="uppercase"
        mb={8}
      >
        Project Gallery
      </Heading>

      {/* Projects Grid */}
      <SimpleGrid
        columns={{ base: 1, md: 2, lg: 3 }}
        gap={{ base: 6, md: 8, lg: 10 }}
        maxW="1100px"
        mx="auto"
      >
        {projects.map((project) => (
          <Flex
            key={project.title}
            direction="column"
            border="1px solid #62566b"
            borderRadius="12px"
            overflow="hidden"
            bg="transparent"
            minW="0"
            transition="transform 0.3s ease"
            _hover={{
              transform: "translateY(-5px)",
            }}
          >
            {/* Project Image */}
            <Image
              src={project.image}
              alt={project.title}
              w="100%"
              h={{ base: "190px", md: "160px" }}
              objectFit="cover"
            />

            {/* Project Details */}
            <Flex
              direction="column"
              flex="1"
              p={2}
              gap={3}
            >
              <Heading
                as="h2"
                fontFamily="Georgia, serif"
                fontSize="16px"
                textAlign="center"
                fontWeight="bold"
                minH="40px"
                display="flex"
                alignItems="center"
                justifyContent="center"
              >
                {project.title}
              </Heading>

              <Text
                fontFamily="Georgia, serif"
                fontSize="14px"
                lineHeight="1.3"
                flex="1"
              >
                {project.description}
              </Text>

              {/* Project Link */}
              <Flex justify="center" mt={2} mb={2}>
                <Link
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  bg="#800080"
                  color="white"
                  fontSize="12px"
                  fontWeight="bold"
                  px={3}
                  py={2}
                  borderRadius="6px"
                  textDecoration="none"
                  _hover={{
                    bg: "#5f005f",
                    textDecoration: "none",
                  }}
                >
                  See project
                </Link>
              </Flex>
            </Flex>
          </Flex>
        ))}
      </SimpleGrid>
    </Box>
  )
}

export default Projects