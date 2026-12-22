import React from "react"
import {
  Box,
  Flex,
  Heading,
  Image,
} from "@chakra-ui/react"

const proficientSkills = [
  { src: "./src/assets/images/html_logo.jpg", alt: "HTML5" },
  { src: "./src/assets/images/css-logo.png", alt: "CSS3" },
  { src: "./src/assets/images/js_logo.png", alt: "JavaScript" },
  { src: "./src/assets/images/react_logo.png", alt: "React" },
  { src: "./src/assets/images/motion_logo.png", alt: "Motion" },
  { src: "./src/assets/images/bootstrap_logo.png", alt: "Bootstrap" },
  { src: "./src/assets/images/tailwind_logo.png", alt: "Tailwind CSS" },
  { src: "./src/assets/images/sass_logo.png", alt: "Sass" },
  { src: "./src/assets/images/chakra.jpg", alt: "Chakra" },
]

const learningSkills = [
  { src: "./src/assets/images/react_native_logo.png", alt: "React Native" },
  { src: "./src/assets/images/python-logo.png", alt: "Python" },
  { src: "./src/assets/images/expo_logo.png", alt: "Expo" },
]

function SkillCards({ skills }) {
  return (
    <Flex
      wrap="wrap"
      gap={{ base: "20px", md: "36px" }}
      justify="flex-start"
    >
      {skills.map((skill) => (
        <Flex
          key={skill.alt}
          w={{ base: "105px", md: "132px" }}
          h={{ base: "105px", md: "132px" }}
          align="center"
          justify="center"
          bg="white"
          borderRadius="20px"
          border="1px solid #e2c9e5"
          boxShadow="0 4px 10px rgba(111, 51, 123, 0.4)"
          p="20px"
        >
          <Image
            src={skill.src}
            alt={skill.alt}
            maxW="100%"
            maxH="100%"
            objectFit="contain"
          />
        </Flex>
      ))}
    </Flex>
  )
}

function Skills() {
  return (
    <Box as="section" py={4} px={{ base: 4, md: 8 }}>
      <Heading
        as="h1"
        fontFamily="Georgia, serif"
        fontSize={{ base: "24px", md: "30px" }}
        fontWeight="bold"
        textTransform="uppercase"
        mb={8}
      >
        Skills Showcase
      </Heading>

      <Box>
        {/* Proficient Skills */}
        <Box mb={10}>
          <Heading
            as="h2"
            fontFamily="Georgia, serif"
            fontSize={{ base: "18px", md: "24px" }}
            color="#39305e"
            textTransform="uppercase"
            mb={5}
            ml={{ base: 0, md: "6%" }}
          >
            Proficient In:
          </Heading>

          <SkillCards skills={proficientSkills} />
        </Box>

        {/* Skills Being Learned */}
        <Box>
          <Heading
            as="h2"
            fontFamily="Georgia, serif"
            fontSize={{ base: "18px", md: "24px" }}
            color="#39305e"
            textTransform="uppercase"
            mb={5}
            ml={{ base: 0, md: "6%" }}
          >
            Learning:
          </Heading>

          <SkillCards skills={learningSkills} />
        </Box>
      </Box>
    </Box>
  )
}

export default Skills