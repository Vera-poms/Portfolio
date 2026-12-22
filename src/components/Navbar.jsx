import {
  HStack,
  Link,
  Button,
  IconButton,
  Drawer,
  VStack,
  useDisclosure,
} from "@chakra-ui/react"
import { Menu, X } from "lucide-react" // or any icon set you have installed

function Navbar() {
  const { open, onOpen, onClose } = useDisclosure()

  return (
    <HStack as="header" justify="space-between" px="4" py="3" 
    position="sticky"
      top="0"
      zIndex="1000"
      backgroundColor="white">
      <HStack fontWeight="semibold">
        Vera Ama Pomaa
      </HStack>

      {/* Desktop links — hidden on small screens */}
      <HStack gap="6" display={{ base: "none", md: "flex" }}>
        <Link href="#about">About Me</Link>
        <Link href="#projects">Projects</Link>
        <Link href="#contact">Contact Me</Link>
      </HStack>

      <HStack gap="2" display={{ base: "none", md: "flex" }}>
        <Button size="sm">
            <a href="https://drive.google.com/drive/folders/1ge2i8XVnhlgo8WpxlnkS0OPE_ryO5kOj?usp=drive_link">
                Download my CV
            </a>
        </Button>
      </HStack>

      {/* Hamburger — only visible on small screens */}
      <IconButton
        aria-label="Open menu"
        display={{ base: "flex", md: "none" }}
        onClick={onOpen}
        variant="ghost"
      >
        <Menu />
      </IconButton>

      {/* Mobile drawer menu */}
      <Drawer.Root open={open} onOpenChange={(e) => !e.open && onClose()}>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content>
            <Drawer.Header display="flex">
              <IconButton aria-label="Close menu" onClick={onClose} variant="ghost" ms="auto">
                <X />
              </IconButton>
            </Drawer.Header>
            <Drawer.Body>
              <VStack align={{ base: "center", md: "left" }}gap="4">
                <Link href="#about" onClick={onClose}>About Me</Link>
                <Link href="#projects" onClick={onClose}>Projects</Link>
                <Link href="#contact" onClick={onClose}>Contact Me</Link>
                <Button onClick={onClose}>
                    <a href="https://drive.google.com/drive/folders/1ge2i8XVnhlgo8WpxlnkS0OPE_ryO5kOj?usp=drive_link">
                        Download my CV
                    </a>
                </Button>
              </VStack>
            </Drawer.Body>
          </Drawer.Content>
        </Drawer.Positioner>
      </Drawer.Root>
    </HStack>
  )
}

export default Navbar