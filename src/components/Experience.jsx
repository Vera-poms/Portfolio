import {
  Box,
  Heading,
  Text,
} from "@chakra-ui/react"

function Experience() {
  return (
    <Box as="section" py={4} px={{ base: 4, md: 6 }}>
      {/* Section Heading */}
      <Heading
        as="h1"
        fontFamily="Georgia, serif"
        fontSize={{ base: "24px", md: "30px" }}
        fontWeight="bold"
        textTransform="uppercase"
        mb={6}
      >
        Experience
      </Heading>

      {/* Experience Details */}
      <Box
        width="100%"
        maxW="860px"
        px={{ base: 0, md: 2 }}
      >
        {/* Frontend Developer */}
        <Box mb={{ base: 12, md: 20 }}>
          <Heading
            as="h2"
            fontFamily="Georgia, serif"
            fontSize={{ base: "19px", md: "24px" }}
            color="#39305e"
            textAlign="center"
            textTransform="uppercase"
            mb={4}
          >
            Front-end Developer
          </Heading>

          <Text
            fontFamily="Georgia, serif"
            fontSize="14px"
            lineHeight="1.25"
          >
            As a Frontend Web Developer, I design and build responsive,
            user-focused web applications with React and modern CSS frameworks
            like Tailwind CSS. My experience includes developing e-commerce
            prototypes with product catalogs, cart and checkout flows, and
            creating interactive platforms such as a nested comments system. I
            focus on clean UI design, full CRUD functionality, mobile-first
            responsiveness, and seamless deployment with Netlify, showcasing
            end-to-end project ownership from development to hosting.
          </Text>
        </Box>

        {/* Backend Developer */}
        <Box>
          <Heading
            as="h2"
            fontFamily="Georgia, serif"
            fontSize={{ base: "19px", md: "24px" }}
            color="#39305e"
            textAlign="center"
            textTransform="uppercase"
            mb={4}
          >
            Back-end Developer
          </Heading>

          <Text
            fontFamily="Georgia, serif"
            fontSize="14px"
            lineHeight="1.25"
          >
            As a Backend Developer, I build secure and scalable APIs with
            FastAPI and MongoDB. My experience includes implementing JWT
            authentication with role-based access control, designing and
            documenting RESTful endpoints, and ensuring seamless integration
            with frontend applications. I focus on data security, API usability,
            and efficient storage/retrieval systems, delivering backend
            solutions that support reliable and dynamic web applications.
          </Text>
        </Box>
      </Box>
    </Box>
  )
}

export default Experience