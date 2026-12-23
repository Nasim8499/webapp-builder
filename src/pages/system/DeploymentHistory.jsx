import React, { useState } from "react";
import { Box, Flex, Select, SimpleGrid, Table, TableContainer, Tbody, Td, Text, Th, Thead, Tr } from "@chakra-ui/react";
import { FiCheckCircle, FiClock, FiRefreshCw, FiXCircle } from "react-icons/fi";
import PageHeader from "../../components/system/PageHeader";
import Panel from "../../components/system/Panel";
import StatCard from "../../components/system/StatCard";
import StatusBadge from "../../components/system/StatusBadge";
import { deployments } from "../../data/systemData";
import { formatDateTime } from "../../utils/format";

export default function DeploymentHistory() {
  const [status, setStatus] = useState("all");

  const visible = deployments.filter((deployment) => status === "all" || deployment.status === status);
  const succeeded = deployments.filter((deployment) => deployment.status === "success").length;
  const failed = deployments.filter((deployment) => deployment.status === "failed").length;
  const successRate = Math.round((succeeded / deployments.length) * 100);
  const latest = deployments[0];

  return (
    <>
      <PageHeader title="Deployment history" description="Every deployment action on the project, newest first." />

      <SimpleGrid columns={{ base: 1, md: 2, xl: 4 }} spacing={4} mb={6}>
        <StatCard label="Deployments tracked" value={`${deployments.length}`} hint="Across production and staging" icon={FiRefreshCw} />
        <StatCard label="Succeeded" value={`${succeeded}`} hint={`${successRate}% success rate`} icon={FiCheckCircle} colorScheme="green" />
        <StatCard label="Failed" value={`${failed}`} hint="Includes automatic retries" icon={FiXCircle} colorScheme="red" />
        <StatCard label="Latest deploy" value={latest.version} hint={formatDateTime(latest.startedAt)} icon={FiClock} colorScheme="purple" />
      </SimpleGrid>

      <Panel
        title="Deployments"
        description={`${visible.length} of ${deployments.length} shown`}
        actions={
          <Select size="sm" maxW="180px" value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="all">All statuses</option>
            <option value="success">Success</option>
            <option value="failed">Failed</option>
            <option value="rolled_back">Rolled back</option>
          </Select>
        }
      >
        <TableContainer>
          <Table size="sm">
            <Thead>
              <Tr>
                <Th>Deployment</Th>
                <Th>Version</Th>
                <Th>Environment</Th>
                <Th>Status</Th>
                <Th>Commit</Th>
                <Th>Trigger</Th>
                <Th>Actor</Th>
                <Th>Duration</Th>
                <Th>Started</Th>
              </Tr>
            </Thead>
            <Tbody>
              {visible.map((deployment) => (
                <Tr key={deployment.id}>
                  <Td>
                    <Flex align="center" gap={2}>
                      <Box boxSize={2} borderRadius="full" bg={deployment.status === "success" ? "green.400" : deployment.status === "failed" ? "red.400" : "purple.400"} />
                      <Text fontSize="sm" fontFamily="mono" color="gray.700">
                        {deployment.id}
                      </Text>
                    </Flex>
                  </Td>
                  <Td>
                    <Text fontWeight="medium" color="gray.800">
                      {deployment.version}
                    </Text>
                  </Td>
                  <Td>
                    <Text fontSize="sm" color="gray.600">
                      {deployment.environment}
                    </Text>
                  </Td>
                  <Td>
                    <StatusBadge status={deployment.status} />
                  </Td>
                  <Td>
                    <Text fontSize="xs" fontFamily="mono" color="gray.600">
                      {deployment.commit}
                    </Text>
                  </Td>
                  <Td>
                    <Text fontSize="sm" color="gray.600">
                      {deployment.trigger}
                    </Text>
                  </Td>
                  <Td>
                    <Text fontSize="sm" color="gray.600">
                      {deployment.actor}
                    </Text>
                  </Td>
                  <Td>
                    <Text fontSize="sm" color="gray.600">
                      {deployment.duration}
                    </Text>
                  </Td>
                  <Td>
                    <Text fontSize="sm" color="gray.600">
                      {formatDateTime(deployment.startedAt)}
                    </Text>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </TableContainer>
        {visible.length === 0 && (
          <Text fontSize="sm" color="gray.500" mt={4}>
            No deployments with that status.
          </Text>
        )}
      </Panel>
    </>
  );
}
