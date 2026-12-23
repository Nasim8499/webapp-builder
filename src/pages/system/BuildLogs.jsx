import React, { useState } from "react";
import { Box, Flex, HStack, SimpleGrid, Text, VStack } from "@chakra-ui/react";
import PageHeader from "../../components/system/PageHeader";
import Panel from "../../components/system/Panel";
import StatusBadge from "../../components/system/StatusBadge";
import { builds } from "../../data/systemData";
import { formatDateTime } from "../../utils/format";

export default function BuildLogs() {
  const [selectedId, setSelectedId] = useState(builds[0].id);
  const selected = builds.find((build) => build.id === selectedId) || builds[0];
  const failed = builds.filter((build) => build.status === "failed").length;

  return (
    <>
      <PageHeader title="Build logs" description={`${builds.length} recent image builds · ${failed} failed`} />

      <SimpleGrid columns={{ base: 1, xl: 3 }} spacing={4}>
        <Panel title="Builds" description="Newest first">
          <VStack align="stretch" spacing={2}>
            {builds.map((build) => {
              const active = build.id === selected.id;
              return (
                <Box
                  key={build.id}
                  as="button"
                  textAlign="left"
                  borderWidth="1px"
                  borderColor={active ? "blue.300" : "gray.200"}
                  bg={active ? "blue.50" : "white"}
                  borderRadius="lg"
                  px={3}
                  py={2}
                  onClick={() => setSelectedId(build.id)}
                  _hover={{ borderColor: "blue.300" }}
                >
                  <Flex justify="space-between" align="center" gap={2}>
                    <HStack spacing={2} minW={0}>
                      <Box boxSize={2} borderRadius="full" bg={build.status === "success" ? "green.400" : "red.400"} flexShrink={0} />
                      <Text fontSize="sm" fontWeight="medium" color="gray.800" noOfLines={1}>
                        {build.service}
                      </Text>
                    </HStack>
                    <Text fontSize="xs" color="gray.500" flexShrink={0}>
                      {build.duration}
                    </Text>
                  </Flex>
                  <Text fontSize="xs" color="gray.500" fontFamily="mono" mt={1} noOfLines={1}>
                    {build.id} · {build.image}
                  </Text>
                </Box>
              );
            })}
          </VStack>
        </Panel>

        <Panel
          title={`${selected.id} · ${selected.service}`}
          description={`${selected.image} · finished ${formatDateTime(selected.finishedAt)} in ${selected.duration}`}
          gridColumn={{ xl: "span 2" }}
          actions={<StatusBadge status={selected.status} />}
        >
          <Box bg="gray.900" borderRadius="lg" p={4} maxH="62vh" overflowY="auto" fontFamily="mono" fontSize="sm">
            <VStack align="stretch" spacing={1}>
              {selected.log.map((line, index) => (
                <Text key={index} color={line.includes("error") || line.includes("ERROR") ? "red.300" : line.startsWith("#") ? "gray.400" : "gray.100"} wordBreak="break-word">
                  {line}
                </Text>
              ))}
            </VStack>
          </Box>
          <Text fontSize="xs" color="gray.500" mt={3}>
            Build output is captured per service and kept for the last 20 builds.
          </Text>
        </Panel>
      </SimpleGrid>
    </>
  );
}
