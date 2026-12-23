import React from "react";
import { Box, Flex, Text } from "@chakra-ui/react";

export default function Panel({ title, description, actions, children, ...rest }) {
  return (
    <Box bg="white" borderWidth="1px" borderColor="gray.200" borderRadius="xl" overflow="hidden" {...rest}>
      {(title || actions) && (
        <Flex px={5} py={4} borderBottomWidth="1px" borderColor="gray.100" justify="space-between" align="center" gap={3} wrap="wrap">
          <Box minW={0}>
            {title && (
              <Text fontWeight="semibold" color="gray.800">
                {title}
              </Text>
            )}
            {description && (
              <Text fontSize="sm" color="gray.500">
                {description}
              </Text>
            )}
          </Box>
          {actions}
        </Flex>
      )}
      <Box p={5}>{children}</Box>
    </Box>
  );
}
