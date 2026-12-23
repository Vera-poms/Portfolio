import { Box, Flex, Grid, GridItem, Text, Link, SimpleGrid } from "@chakra-ui/react"
import { MessageCircle, Mail, Briefcase, Download } from "lucide-react"
import { FaGithub } from "react-icons/fa"
import { colors, heroGradientProps, textStyles } from "./tokens"

const CV_URL =
  "https://drive.google.com/drive/folders/1ge2i8XVnhlgo8WpxlnkS0OPE_ryO5kOj?usp=drive_link"

const socials = [
  { label: "WhatsApp", icon: MessageCircle, href: "https://wa.me/2330551328172" },
  { label: "Email", icon: Mail, href: "mailto:verapomaa99@gmail.com" },
  { label: "GitHub", icon: FaGithub, href: "https://github.com/Vera-poms" },
  {
    label: "LinkedIn",
    icon: Briefcase,
    href: "https://www.linkedin.com/in/vera-ama-pomaa-9a3b24179/?originalSubdomain=gh",
  },
]

function Contact() {
  return (
    <Box
      as="footer"
      id="contact"
      color={colors.pureWhite}
      {...heroGradientProps}
    >
      <Flex
        maxW="1200px"
        mx="auto"
        direction="column"
        gap={{ base: 6, md: 8 }}
        py={{ base: "40px", md: "64px" }}
        px={{ base: 4, md: 8 }}
      >
        <Grid
          templateColumns={{ base: "1fr", md: "repeat(12, 1fr)" }}
          alignItems="center"
          gap={{ base: 6, md: 8 }}
        >
          <GridItem colSpan={{ base: 1, md: 6 }}>
            <Flex direction="column" gap={2}>
              <Text {...textStyles.labelSm} color={colors.pureWhite}>
                GET IN TOUCH
              </Text>
              <Box as="h2" {...textStyles.headlineLg} color={colors.pureWhite}>
                Contact Information
              </Box>
              <Text {...textStyles.bodyMd} color={colors.pureWhite} maxW="480px">
                Open to full-stack engineering roles, collaborative product builds,
                and technical conversations.
              </Text>
            </Flex>
          </GridItem>

          <GridItem colSpan={{ base: 1, md: 6 }}>
            {/* Mobile: 2x2 grid */}
            <SimpleGrid columns={2} gap={3} display={{ base: "grid", md: "none" }}>
              {socials.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  display="inline-flex"
                  alignItems="center"
                  justifyContent="center"
                  gap={2}
                  px={4}
                  py={2}
                  borderRadius="full"
                  bg={colors.pureWhite}
                  color={colors.pureBlack}
                  {...textStyles.labelLg}
                  _hover={{ textDecoration: "none", opacity: 0.9 }}
                >
                  <social.icon size={18} />
                  {social.label}
                </Link>
              ))}
            </SimpleGrid>

            {/* Desktop: right-aligned wrapped row */}
            <Flex
              display={{ base: "none", md: "flex" }}
              wrap="wrap"
              align="center"
              justify="flex-end"
              gap={4}
            >
              {socials.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  display="inline-flex"
                  alignItems="center"
                  justifyContent="center"
                  gap={2}
                  px={4}
                  py={2}
                  borderRadius="full"
                  bg={colors.pureWhite}
                  color={colors.pureBlack}
                  {...textStyles.labelLg}
                  _hover={{ textDecoration: "none", opacity: 0.9 }}
                >
                  <social.icon size={18} />
                  {social.label}
                </Link>
              ))}
            </Flex>
          </GridItem>
        </Grid>

        {/* Bottom bar: copyright + CV button */}
        <Flex
          direction={{ base: "column-reverse", md: "row" }}
          align={{ base: "stretch", md: "center" }}
          justify="space-between"
          gap={4}
          pt={{ base: 4, md: 6 }}
          borderTop="1px solid"
          borderColor="rgba(255,255,255,0.3)"
        >
          <Text
            textAlign={{ base: "center", md: "left" }}
            {...textStyles.labelLg}
            color={colors.pureWhite}
          >
            Copyright © 2026 Vera Ama Pomaa. All rights reserved.
          </Text>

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
    </Box>
  )
}

export default Contact