import {
  Box,
  HStack,
  Link,
  Button,
  IconButton,
  Drawer,
  VStack,
  useDisclosure,
} from "@chakra-ui/react"
import { Menu, X, Download } from "lucide-react"
import { colors, fonts, textStyles } from "./tokens"

const CV_URL =
  "https://drive.google.com/drive/folders/1ge2i8XVnhlgo8WpxlnkS0OPE_ryO5kOj?usp=drive_link"

const navLinks = [
  { href: "#about", label: "About Me" },
  { href: "#skills", label: "Skills Showcase" },
  { href: "#projects", label: "Project Gallery" },
  { href: "#contact", label: "Contact Me" },
]

function Navbar() {
  const { open, onOpen, onClose } = useDisclosure()

  return (
    <Box
      as="header"
      id="top"
      position="sticky"
      top="0"
      zIndex="1000"
      bg={colors.pureWhite}
      borderBottom="1px solid"
      borderColor={colors.outlineVariant}
    >
      <HStack
        maxW="1200px"
        mx="auto"
        justify="space-between"
        gap={6}
        px={{ base: 4, md: 8 }}
        py={4}
      >
        <Link
          href="#top"
          {...textStyles.titleLg}
          color={colors.pureBlack}
          _hover={{ textDecoration: "none" }}
        >
          Vera Ama Pomaa
        </Link>

        {/* Desktop links */}
        <HStack gap={8} display={{ base: "none", md: "flex" }}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              {...textStyles.labelLg}
              color={colors.pureBlack}
              _hover={{ color: colors.primary, textDecoration: "none" }}
            >
              {link.label}
            </Link>
          ))}
        </HStack>

        {/* Desktop CTA */}
        <HStack gap={2} display={{ base: "none", md: "flex" }}>
          <Link
            href={CV_URL}
            target="_blank"
            rel="noopener noreferrer"
            display="inline-flex"
            alignItems="center"
            justifyContent="center"
            gap={2}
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
        </HStack>

        {/* Hamburger — mobile only */}
        <IconButton
          aria-label="Open navigation menu"
          display={{ base: "flex", md: "none" }}
          onClick={onOpen}
          borderRadius="full"
          w="44px"
          h="44px"
          bg={colors.surfaceContainer}
          color={colors.pureBlack}
          border="1px solid"
          borderColor={colors.outlineVariant}
          transition="background-color 150ms ease-out"
          _hover={{ bg: colors.surfaceContainerHigh }}
        >
          <Menu />
        </IconButton>

        {/* Mobile drawer menu */}
        <Drawer.Root open={open} onOpenChange={(e) => !e.open && onClose()}>
          <Drawer.Backdrop />
          <Drawer.Positioner>
            <Drawer.Content bg={colors.pureWhite} fontFamily={fonts.body}>
              <Drawer.Header display="flex">
                <IconButton
                  aria-label="Close navigation menu"
                  onClick={onClose}
                  variant="ghost"
                  ms="auto"
                  color={colors.pureBlack}
                >
                  <X />
                </IconButton>
              </Drawer.Header>
              <Drawer.Body>
                <VStack align="center" gap={4}>
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={onClose}
                      {...textStyles.labelLg}
                      color={colors.pureBlack}
                      _hover={{ color: colors.primary, textDecoration: "none" }}
                    >
                      {link.label}
                    </Link>
                  ))}

                  <Button
                    asChild
                    onClick={onClose}
                    w="full"
                    borderRadius="full"
                    bg={colors.pureBlack}
                    color={colors.pureWhite}
                    {...textStyles.labelLg}
                    _hover={{ bg: colors.pureBlack, opacity: 0.85 }}
                  >
                    <a href={CV_URL} target="_blank" rel="noopener noreferrer">
                      <Download size={18} style={{ marginRight: 8 }} />
                      Download my CV
                    </a>
                  </Button>
                </VStack>
              </Drawer.Body>
            </Drawer.Content>
          </Drawer.Positioner>
        </Drawer.Root>
      </HStack>
    </Box>
  )
}

export default Navbar