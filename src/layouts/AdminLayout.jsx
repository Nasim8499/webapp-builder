import React from "react";
import { Badge, Box, Divider, Flex, HStack, Icon, Link as ChakraLink, Text, Tooltip } from "@chakra-ui/react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { FiArrowLeft, FiClock, FiCode, FiCpu, FiGrid, FiHardDrive, FiHeart, FiLock, FiPackage, FiServer, FiSettings, FiShare2, FiTerminal } from "react-icons/fi";
import { project } from "../data/systemData";

const NAV = [
  { to: "/dashboard", label: "Dashboard", icon: FiGrid },
  { to: "/settings", label: "Configuration", icon: FiSettings },
  { to: "/logs", label: "Container logs", icon: FiTerminal },
  { to: "/services", label: "Service status", icon: FiServer },
  { to: "/environment-variables", label: "Environment variables", icon: FiCode },
  { to: "/deployment-history", label: "Deployment history", icon: FiClock },
  { to: "/resource-monitor", label: "Resource monitor", icon: FiCpu },
  { to: "/network-topology", label: "Network topology", icon: FiShare2 },
  { to: "/build-logs", label: "Build logs", icon: FiPackage },
  { to: "/volumes", label: "Volume manager", icon: FiHardDrive },
  { to: "/secrets", label: "Secret manager", icon: FiLock },
  { to: "/health-checks", label: "Health checks", icon: FiHeart },
];

export default function AdminLayout() {
  const { pathname } = useLocation();
  const current = NAV.find((item) => item.to === pathname);

  return (
    <Flex direction={{ base: "column", lg: "row" }} minH="100vh" bg="gray.50">
      <Box as="aside" display="flex" flexDirection="column" bg="brand.900" color="white" w={{ base: "100%", lg: "264px" }} flexShrink={0}>
        <Box px={5} py={5}>
          <Text fontSize="xs" fontWeight="bold" letterSpacing="wider" textTransform="uppercase" color="blue.200">
            System console
          </Text>
          <Text fontSize="lg" fontWeight="semibold" mt={1}>
            {project.composeProject}
          </Text>
          <HStack mt={2} spacing={2}>
            <Badge colorScheme="green" variant="subtle" borderRadius="full">
              {project.environment}
            </Badge>
            <Text fontSize="xs" color="blue.200">
              {project.version}
            </Text>
          </HStack>
        </Box>
        <Divider borderColor="whiteAlpha.200" />
        <Flex as="nav" direction={{ base: "row", lg: "column" }} overflowX={{ base: "auto", lg: "visible" }} px={3} py={3} gap={1}>
          {NAV.map((item) => (
            <ChakraLink
              as={NavLink}
              key={item.to}
              to={item.to}
              display="flex"
              alignItems="center"
              gap={3}
              px={3}
              py={2}
              borderRadius="md"
              fontSize="sm"
              whiteSpace="nowrap"
              color="whiteAlpha.800"
              _hover={{ bg: "whiteAlpha.200", color: "white", textDecoration: "none" }}
              _activeLink={{ bg: "whiteAlpha.300", color: "white", fontWeight: "semibold" }}
            >
              <Icon as={item.icon} boxSize={4} />
              {item.label}
            </ChakraLink>
          ))}
        </Flex>
        <Box px={5} py={5} mt="auto" borderTopWidth="1px" borderColor="whiteAlpha.200">
          <ChakraLink as={NavLink} to="/" display="flex" alignItems="center" gap={2} fontSize="sm" color="blue.200" _hover={{ color: "white", textDecoration: "none" }}>
            <Icon as={FiArrowLeft} boxSize={4} />
            Back to the builder
          </ChakraLink>
          <Text fontSize="xs" color="whiteAlpha.600" mt={3} lineHeight="tall" display={{ base: "none", lg: "block" }}>
            Console pages read the sample stack in src/data/systemData.js until a system agent is connected.
          </Text>
        </Box>
      </Box>

      <Flex direction="column" flex="1" minW={0}>
        <Flex
          as="header"
          bg="white"
          borderBottomWidth="1px"
          borderColor="gray.200"
          px={{ base: 5, lg: 8 }}
          py={4}
          align="center"
          justify="space-between"
          gap={3}
          wrap="wrap"
        >
          <HStack spacing={2} fontSize="sm" color="gray.500">
            <Text>Console</Text>
            <Text>/</Text>
            <Text color="gray.800" fontWeight="medium">
              {current?.label || "Overview"}
            </Text>
          </HStack>
          <Tooltip label="These pages render the built-in sample stack. Connect a system agent to show live container data." hasArrow>
            <Badge colorScheme="orange" variant="subtle" borderRadius="full" px={2} py={1} cursor="help">
              Sample data
            </Badge>
          </Tooltip>
        </Flex>
        <Box as="main" px={{ base: 5, lg: 8 }} py={6} flex="1">
          <Outlet />
        </Box>
      </Flex>
    </Flex>
  );
}
