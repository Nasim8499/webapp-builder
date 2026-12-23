import React from "react";
import { Box, Flex, Icon, Text } from "@chakra-ui/react";

export default function StatCard({ label, value, hint, icon, colorScheme = "blue" }) {
  return (
    <Box bg="white" borderWidth="1px" borderColor="gray.200" borderRadius="xl" p={5}>
      <Flex justify="space-between" align="flex-start" gap={3}>
        <Box minW={0}>
          <Text fontSize="sm" color="gray.500" fontWeight="medium">
            {label}
          </Text>
          <Text fontSize="3xl" fontWeight="bold" mt={1} lineHeight="1.1" color="gray.800">
            {value}
          </Text>
          {hint && (
            <Text fontSize="xs" color="gray.500" mt={1}>
              {hint}
            </Text>
          )}
        </Box>
        {icon && (
          <Flex bg={`${colorScheme}.50`} color={`${colorScheme}.500`} boxSize={10} align="center" justify="center" borderRadius="lg" flexShrink={0}>
            <Icon as={icon} boxSize={5} />
          </Flex>
        )}
      </Flex>
    </Box>
  );
}
