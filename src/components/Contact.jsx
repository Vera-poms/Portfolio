import {
  Box,
  Flex,
  Heading,
  Image,
  Link,
  Text,
} from "@chakra-ui/react"

function Contact() {
  return (
    <Box
      as="footer"
      id="contact"
      py={4}
      px={{ base: 4, md: 6 }}
    >
      {/* Section Heading */}
      <Heading
        as="h1"
        fontFamily="Georgia, serif"
        fontSize={{ base: "24px", md: "30px" }}
        fontWeight="bold"
        textTransform="uppercase"
        mb={6}
      >
        Contact Information
      </Heading>

      {/* Contact Details */}
      <Flex
        direction="column"
        align="center"
        justify="center"
        gap={4}
        py={4}
      >
        {/* Profile Links */}
        <Flex
          align="center"
          justify="center"
          gap={{ base: 6, md: 12 }}
          wrap="wrap"
        >
          <Link
            href="https://wa.me/2330551328172"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
          >
            <Image
              src="/images/whatsapp (1).png"
              alt="WhatsApp"
              w="42px"
              h="42px"
              objectFit="contain"
            />
          </Link>

          <Link
            href="mailto:verapomaa99@gmail.com"
            aria-label="Email"
          >
            <Image
              src="/images/email (3).png"
              alt="Email"
              w="42px"
              h="42px"
              objectFit="contain"
            />
          </Link>

          <Link
            href="https://github.com/Vera-poms"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <Image
              src="/images/github (1).png"
              alt="GitHub"
              w="42px"
              h="42px"
              objectFit="contain"
            />
          </Link>

          <Link
            href="https://www.linkedin.com/in/vera-ama-pomaa-9a3b24179/?originalSubdomain=gh"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <Image
              src="/images/linkedin (1).png"
              alt="LinkedIn"
              w="42px"
              h="42px"
              objectFit="contain"
            />
          </Link>
        </Flex>

        {/* Download CV */}
        <Link
          href="https://drive.google.com/drive/folders/1ge2i8XVnhlgo8WpxlnkS0OPE_ryO5kOj?usp=drive_link"
          target="_blank"
          rel="noopener noreferrer"
          bg="#800080"
          color="white"
          fontFamily="Georgia, serif"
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
          Download my CV
        </Link>

        {/* Copyright */}
        <Text
          fontFamily="Georgia, serif"
          fontSize="11px"
          textAlign="center"
        >
          Copyright ©, All rights reserved.
        </Text>
      </Flex>
    </Box>
  )
}

export default Contact