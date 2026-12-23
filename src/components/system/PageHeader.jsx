import React from "react";
import { Box, Flex, Heading, HStack, Text } from "@chakra-ui/react";

export default function PageHeader({ title, description, actions }) {
  return (
    <Flex justify="space-between" align="flex-start" gap={4} mb={6} wrap="wrap">
      <Box minW={0}>
        <Heading size="lg" color="gray.800">
          {title}
        </Heading>
        {description && (
          <Text color="gray.500" fontSize="sm" mt={1}>
            {description}
          </Text>
        )}
      </Box>
      {actions && <HStack spacing={2}>{actions}</HStack>}
    </Flex>
  );
}
