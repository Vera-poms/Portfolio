import { Box, Flex, Grid, GridItem, Image, Text, Link } from "@chakra-ui/react"
import { ArrowRight, Download } from "lucide-react"
import { colors, heroGradientProps, textStyles } from "./tokens"
import profilePic from "../assets/images/my_profile.jpg"

const CV_URL =
  "https://drive.google.com/drive/folders/1ge2i8XVnhlgo8WpxlnkS0OPE_ryO5kOj?usp=drive_link"

function Hero() {
  return (
    <Box as="section" color={colors.pureWhite} {...heroGradientProps}>
      <Grid
        maxW="1200px"
        mx="auto"
        px={{ base: 4, md: 8 }}
        py={{ base: "40px", md: "64px" }}
        templateColumns={{ base: "1fr", md: "repeat(12, 1fr)" }}
        alignItems="center"
        gap={{ base: 6, md: 8 }}
      >
        {/* Text column — below image on mobile, left 7 cols on desktop */}
        <GridItem
          colSpan={{ base: 1, md: 7 }}
          order={{ base: 2, md: 1 }}
        >
          <Flex
            direction="column"
            align={{ base: "center", md: "flex-start" }}
            textAlign={{ base: "center", md: "left" }}
            gap={6}
          >
            <Box
              px={4}
              py={1}
              borderRadius="full"
              bg={colors.pureBlack}
              color={colors.pureWhite}
              {...textStyles.labelSm}
            >
              FULL-STACK WEB DEVELOPER
            </Box>

            <Box
              as="h1"
              {...textStyles.displayLgMobile}
              maxW="720px"
            >
              Welcome, I'm Vera Ama Pomaa
            </Box>

            <Text {...textStyles.bodyMd} maxW="520px">
              Turning ideas into reliable, production-ready web applications across
              React, Next.js, TypeScript, and FastAPI.
            </Text>

            <Flex
              direction={{ base: "column", md: "row" }}
              flexWrap="wrap"
              align={{ base: "stretch", md: "center" }}
              w={{ base: "full", md: "auto" }}
              maxW={{ base: "360px", md: "none" }}
              gap={3}
              pt={1}
            >
              <Link
                href="#projects"
                display="inline-flex"
                alignItems="center"
                justifyContent="center"
                gap={2}
                w={{ base: "full", md: "auto" }}
                px={6}
                py={3}
                borderRadius="full"
                bg={colors.pureWhite}
                color={colors.pureBlack}
                {...textStyles.labelLg}
                _hover={{ textDecoration: "none", opacity: 0.9 }}
              >
                Explore Projects
                <ArrowRight size={18} />
              </Link>

              <Link
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
                display="inline-flex"
                alignItems="center"
                justifyContent="center"
                gap={2}
                w={{ base: "full", md: "auto" }}
                px={6}
                py={3}
                borderRadius="full"
                bg={colors.pureBlack}
                color={colors.pureWhite}
                {...textStyles.labelLg}
                _hover={{ textDecoration: "none", opacity: 0.9 }}
              >
                <Download size={18} />
                Download my CV
              </Link>
            </Flex>
          </Flex>
        </GridItem>

        {/* Image column — top on mobile, right 5 cols on desktop */}
        <GridItem
          colSpan={{ base: 1, md: 5 }}
          order={{ base: 1, md: 2 }}
          display="flex"
          justifyContent={{ base: "center", md: "flex-end" }}
        >
          <Box p={{ base: 1, md: 2 }} borderRadius="full" bg={colors.pureWhite}>
            <Image
              src={profilePic}
              alt="Portrait of Vera Ama Pomaa, Full-Stack Web Developer"
              w={{ base: "144px", md: "288px" }}
              h={{ base: "144px", md: "288px" }}
              borderRadius="full"
              objectFit="cover"
            />
          </Box>
        </GridItem>
      </Grid>
    </Box>
  )
}

export default Hero