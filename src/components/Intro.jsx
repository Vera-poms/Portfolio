import {
  Box,
  Flex,
  Heading,
  Image as ChakraImage,
} from "@chakra-ui/react"
import profilePic from "../assets/images/my_profile.jpg"

function Intro() {
  return (
    <Flex
       direction={{ base: "column", md: "row" }}
      alignItems="center"
      justifyContent="center"
      gap={{ base: 8, md: 12 }}
      px={{ base: 4, md: 8 }}

         >
      {/* Photo: appears first on mobile (order 1), second on desktop */}
      <Flex
        flex="1"
        justifyContent="center"
        alignItems="center"
        order={{ base: 1, md: 2 }}
        w={{ base: "180px", md: "220px" }}
        h={{ base: "180px", md: "320px" }}
        borderRadius="full"
        overflow="hidden"
        position="relative"
        left={{ base: 0, md: "20px" }}
        mx="auto"
      >
        <ChakraImage
            src={profilePic}
            alt="profile-pic"
            w={{ base: "180px", md: "320px" }}
            h={{ base: "180px", md: "320px" }}
            objectFit="fit"
            borderRadius="50%"
            />
      </Flex>

      {/* Text column */}
      <Box
        order={{ base: 2, md: 1 }}
        textAlign={{ base: "center", md: "left" }}
        flex="1"
        maxW={{ base: "100%", md: "560px" }}
      >
        <ChakraImage
          src="https://assets.zyrosite.com/A85D79Zw2bcZMGKK/animation_640_lfz3plng-A3QBGjQE4EUy2rNG.gif"
          alt="Welcome"
          h={{ base: "150px", md: "300px" }}
          mx={{ base: "auto", md: "0" }}
          mb={2}
        />

        <Heading
          as="h1"
          id="about"
          fontFamily="serif"
          fontSize={{ base: "xl", md: "2xl" }}
          mb={4}
        >
          About Me
        </Heading>

        <Box
          as="p"
          className="about"
          borderRadius={{ base: "xl", md: "0" }}
          p={{ base: 5, md: 0 }}
          fontSize={{ base: "sm", md: "md" }}
          lineHeight="1.7"
        >
         I am Vera Ama Pomaa, a Full-Stack Web Developer who enjoys turning ideas into
        reliable, production-ready web applications. I work across React, Next.js, and
        TypeScript on the frontend, and FastAPI on the backend, building secure REST
        APIs, responsive interfaces, and internal tools that solve real business
        problems — currently shipping and maintaining systems for financial
        transaction processing and multi-marketplace e-commerce reporting. I am
        comfortable owning a feature end-to-end, from understanding the requirement to
        deploying and supporting it in production, within Azure and Azure DevOps
        environments. I care about clean, maintainable code and clear communication,
        and I am always looking to pick up new tools and ideas along the way.
        </Box>
      </Box>
    </Flex>
  )
}

export default Intro