import React, { useState } from "react";
import { Box, Flex, HStack, SimpleGrid, Table, TableContainer, Tbody, Td, Text, Th, Thead, Tr, VStack } from "@chakra-ui/react";
import PageHeader from "../../components/system/PageHeader";
import Panel from "../../components/system/Panel";
import StatCard from "../../components/system/StatCard";
import StatusBadge from "../../components/system/StatusBadge";
import { networkEdges, networkNodes, project } from "../../data/systemData";
import { FiGlobe, FiLink2, FiServer } from "react-icons/fi";

const NODE_WIDTH = 180;
const NODE_HEIGHT = 64;
const CANVAS_WIDTH = 720;
const CANVAS_HEIGHT = 352;

const nodesById = Object.fromEntries(networkNodes.map((node) => [node.id, node]));

export default function NetworkTopology() {
  const [selectedId, setSelectedId] = useState("web");
  const selected = nodesById[selectedId];
  const connections = networkEdges.filter((edge) => edge.from === selectedId || edge.to === selectedId);

  return (
    <>
      <PageHeader title="Network topology" description={`Containers attached to ${project.network}, and the traffic between them.`} />

      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4} mb={6}>
        <StatCard label="Containers on the network" value={`${networkNodes.filter((node) => node.kind === "service").length}`} hint={project.network} icon={FiServer} />
        <StatCard label="Links" value={`${networkEdges.length}`} hint="Active container-to-container routes" icon={FiLink2} colorScheme="purple" />
        <StatCard label="Ingress" value=":3000" hint="Published to the internet" icon={FiGlobe} colorScheme="green" />
      </SimpleGrid>

      <SimpleGrid columns={{ base: 1, xl: 3 }} spacing={4}>
        <Panel title="Service map" description="Select a container to inspect its links" gridColumn={{ xl: "span 2" }}>
          <Box overflowX="auto">
            <Box position="relative" width={`${CANVAS_WIDTH}px`} height={`${CANVAS_HEIGHT}px`} bg="gray.50" borderRadius="lg">
              <Box as="svg" position="absolute" top={0} left={0} width={`${CANVAS_WIDTH}px`} height={`${CANVAS_HEIGHT}px`} viewBox={`0 0 ${CANVAS_WIDTH} ${CANVAS_HEIGHT}`}>
                {networkEdges.map((edge) => {
                  const from = nodesById[edge.from];
                  const to = nodesById[edge.to];
                  const x1 = from.x + NODE_WIDTH / 2;
                  const y1 = from.y + NODE_HEIGHT / 2;
                  const x2 = to.x + NODE_WIDTH / 2;
                  const y2 = to.y + NODE_HEIGHT / 2;
                  const active = edge.from === selectedId || edge.to === selectedId;
                  return (
                    <g key={`${edge.from}-${edge.to}`}>
                      <line
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke={active ? "#3182ce" : "#cbd5e0"}
                        strokeWidth={active ? 2 : 1.5}
                        strokeDasharray={to.status === "stopped" ? "4 4" : undefined}
                      />
                      <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 6} textAnchor="middle" fontSize="9" fill="#4a5568" stroke="#f7fafc" strokeWidth="3" paintOrder="stroke">
                        {edge.label}
                      </text>
                    </g>
                  );
                })}
              </Box>

              {networkNodes.map((node) => {
                const active = node.id === selectedId;
                return (
                  <Box
                    key={node.id}
                    position="absolute"
                    left={`${node.x}px`}
                    top={`${node.y}px`}
                    width={`${NODE_WIDTH}px`}
                    height={`${NODE_HEIGHT}px`}
                    px={3}
                    py={2}
                    bg="white"
                    borderRadius="lg"
                    borderWidth="1px"
                    borderColor={active ? "blue.400" : "gray.200"}
                    boxShadow={active ? "0 0 0 3px rgba(49,130,206,0.25)" : "sm"}
                    cursor="pointer"
                    onClick={() => setSelectedId(node.id)}
                    opacity={node.status === "stopped" ? 0.7 : 1}
                  >
                    <HStack spacing={2}>
                      <Box boxSize={2} borderRadius="full" bg={node.status === "stopped" ? "gray.400" : node.kind === "external" ? "purple.400" : "green.400"} />
                      <Text fontSize="sm" fontWeight="semibold" color="gray.800" noOfLines={1}>
                        {node.label}
                      </Text>
                    </HStack>
                    <Text fontSize="xs" color="gray.500" noOfLines={1}>
                      {node.detail}
                    </Text>
                  </Box>
                );
              })}
            </Box>
          </Box>
          <Text fontSize="xs" color="gray.500" mt={3}>
            External traffic enters on port 3000 and is forwarded to the web container; the API reaches third-party services over outbound HTTPS.
          </Text>
        </Panel>

        <VStack spacing={4} align="stretch">
          <Panel title={selected?.label} description={selected?.kind === "external" ? "External endpoint" : "Container"}>
            <VStack align="stretch" spacing={2} fontSize="sm">
              <Flex justify="space-between">
                <Text color="gray.500">Address</Text>
                <Text fontFamily="mono" color="gray.800">
                  {selected?.ip}
                </Text>
              </Flex>
              <Flex justify="space-between">
                <Text color="gray.500">Role</Text>
                <Text color="gray.800">{selected?.detail}</Text>
              </Flex>
              <Flex justify="space-between" align="center">
                <Text color="gray.500">State</Text>
                <StatusBadge status={selected?.status} />
              </Flex>
            </VStack>
          </Panel>

          <Panel title="Links" description={`${connections.length} connection${connections.length === 1 ? "" : "s"}`}>
            <VStack align="stretch" spacing={3}>
              {connections.map((edge) => {
                const otherId = edge.from === selectedId ? edge.to : edge.from;
                const direction = edge.from === selectedId ? "outbound" : "inbound";
                return (
                  <Flex key={`${edge.from}-${edge.to}`} justify="space-between" gap={2}>
                    <Box minW={0}>
                      <Text fontSize="sm" fontWeight="medium" color="gray.800" noOfLines={1}>
                        {nodesById[otherId]?.label}
                      </Text>
                      <Text fontSize="xs" color="gray.500">
                        {edge.label} · {direction}
                      </Text>
                    </Box>
                    <Text fontSize="xs" color="gray.600" flexShrink={0}>
                      {edge.traffic}
                    </Text>
                  </Flex>
                );
              })}
              {connections.length === 0 && (
                <Text fontSize="sm" color="gray.500">
                  This container has no active links.
                </Text>
              )}
            </VStack>
          </Panel>
        </VStack>
      </SimpleGrid>

      <Panel title="Routes" description="Every link in the Compose network" mt={4}>
        <TableContainer>
          <Table size="sm">
            <Thead>
              <Tr>
                <Th>From</Th>
                <Th>To</Th>
                <Th>Protocol</Th>
                <Th isNumeric>Traffic</Th>
              </Tr>
            </Thead>
            <Tbody>
              {networkEdges.map((edge) => (
                <Tr key={`row-${edge.from}-${edge.to}`}>
                  <Td>
                    <Text fontSize="sm" fontFamily="mono" color="gray.700">
                      {edge.from}
                    </Text>
                  </Td>
                  <Td>
                    <Text fontSize="sm" fontFamily="mono" color="gray.700">
                      {edge.to}
                    </Text>
                  </Td>
                  <Td>
                    <Text fontSize="sm" color="gray.600">
                      {edge.label}
                    </Text>
                  </Td>
                  <Td isNumeric>
                    <Text fontSize="sm" color="gray.600">
                      {edge.traffic}
                    </Text>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </TableContainer>
      </Panel>
    </>
  );
}
