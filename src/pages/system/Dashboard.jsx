import React from "react";
import { Box, Flex, HStack, Icon, Progress, SimpleGrid, Table, TableContainer, Tbody, Td, Text, Th, Thead, Tr, VStack } from "@chakra-ui/react";
import { FiActivity, FiAlertTriangle, FiCpu, FiHardDrive, FiLayers } from "react-icons/fi";
import { Link as RouterLink } from "react-router-dom";
import { Link as ChakraLink } from "@chakra-ui/react";
import PageHeader from "../../components/system/PageHeader";
import Panel from "../../components/system/Panel";
import StatCard from "../../components/system/StatCard";
import StatusBadge from "../../components/system/StatusBadge";
import { deployments, project, services } from "../../data/systemData";
import { formatDateTime, formatSize } from "../../utils/format";

export default function Dashboard() {
  const running = services.filter((service) => service.status === "running");
  const healthy = services.filter((service) => service.health === "healthy");
  const stopped = services.filter((service) => service.status !== "running");
  const cpu = running.reduce((total, service) => total + service.cpu, 0);
  const memory = running.reduce((total, service) => total + service.memory, 0);
  const memoryPercent = Math.round((memory / project.memoryLimitMb) * 100);
  const recentDeployments = deployments.slice(0, 5);

  return (
    <>
      <PageHeader
        title="System dashboard"
        description={`${project.composeProject} · ${project.network} · deployed ${project.version} on ${formatDateTime(project.lastDeployedAt)}`}
      />

      <SimpleGrid columns={{ base: 1, md: 2, xl: 4 }} spacing={4} mb={6}>
        <StatCard
          label="Containers running"
          value={`${running.length}/${services.length}`}
          hint={stopped.length ? `${stopped.map((service) => service.name).join(", ")} stopped` : "All containers up"}
          icon={FiLayers}
        />
        <StatCard label="Services healthy" value={`${healthy.length}/${running.length}`} hint="Docker health probes passing" icon={FiActivity} colorScheme="green" />
        <StatCard label="CPU load" value={`${cpu.toFixed(1)}%`} hint="Sum across running containers" icon={FiCpu} colorScheme="purple" />
        <StatCard label="Memory in use" value={formatSize(memory)} hint={`${memoryPercent}% of ${formatSize(project.memoryLimitMb)} limit`} icon={FiHardDrive} colorScheme="orange" />
      </SimpleGrid>

      {stopped.length > 0 && (
        <Flex bg="orange.50" borderWidth="1px" borderColor="orange.200" borderRadius="xl" p={4} mb={6} gap={3} align="flex-start">
          <Icon as={FiAlertTriangle} color="orange.500" boxSize={5} mt="2px" />
          <Box>
            <Text fontWeight="semibold" color="orange.800" fontSize="sm">
              {stopped.length} container{stopped.length > 1 ? "s" : ""} not running
            </Text>
            <Text fontSize="sm" color="orange.800">
              {stopped.map((service) => `${service.container} (${service.role})`).join(", ")}
            </Text>
          </Box>
        </Flex>
      )}

      <SimpleGrid columns={{ base: 1, xl: 2 }} spacing={4}>
        <Panel
          title="Container status"
          description="Every service in the Compose project"
          actions={
            <ChakraLink as={RouterLink} to="/services" fontSize="sm" color="blue.600" fontWeight="medium">
              All services
            </ChakraLink>
          }
        >
          <TableContainer>
            <Table size="sm">
              <Thead>
                <Tr>
                  <Th>Service</Th>
                  <Th>Status</Th>
                  <Th>Health</Th>
                  <Th isNumeric>CPU</Th>
                  <Th isNumeric>Memory</Th>
                </Tr>
              </Thead>
              <Tbody>
                {services.map((service) => (
                  <Tr key={service.id}>
                    <Td>
                      <Text fontWeight="medium" color="gray.800">
                        {service.name}
                      </Text>
                      <Text fontSize="xs" color="gray.500" fontFamily="mono">
                        {service.image}
                      </Text>
                    </Td>
                    <Td>
                      <StatusBadge status={service.status} />
                    </Td>
                    <Td>
                      <StatusBadge status={service.health} />
                    </Td>
                    <Td isNumeric>{service.cpu.toFixed(1)}%</Td>
                    <Td isNumeric>{service.memory ? formatSize(service.memory) : "—"}</Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </TableContainer>
        </Panel>

        <VStack spacing={4} align="stretch">
          <Panel title="Memory pressure" description={`${formatSize(memory)} of ${formatSize(project.memoryLimitMb)}`}>
            <Progress value={memoryPercent} size="sm" borderRadius="full" colorScheme={memoryPercent > 80 ? "red" : "blue"} mb={3} />
            <HStack justify="space-between" fontSize="sm" color="gray.600">
              <Text>{memoryPercent}% allocated</Text>
              <Text>{formatSize(project.memoryLimitMb - memory)} free</Text>
            </HStack>
          </Panel>

          <Panel
            title="Recent deployments"
            description="Latest actions on the project"
            actions={
              <ChakraLink as={RouterLink} to="/deployment-history" fontSize="sm" color="blue.600" fontWeight="medium">
                History
              </ChakraLink>
            }
          >
            <VStack spacing={3} align="stretch">
              {recentDeployments.map((deployment) => (
                <Flex key={deployment.id} justify="space-between" align="center" gap={3}>
                  <Box minW={0}>
                    <Text fontSize="sm" fontWeight="medium" color="gray.800">
                      {deployment.version} · {deployment.environment}
                    </Text>
                    <Text fontSize="xs" color="gray.500">
                      {formatDateTime(deployment.startedAt)} by {deployment.actor}
                    </Text>
                  </Box>
                  <StatusBadge status={deployment.status} flexShrink={0} />
                </Flex>
              ))}
            </VStack>
          </Panel>
        </VStack>
      </SimpleGrid>
    </>
  );
}
