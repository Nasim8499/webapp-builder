import React, { useState } from "react";
import { Box, Flex, HStack, Progress, SimpleGrid, Switch, Table, TableContainer, Tbody, Td, Text, Th, Thead, Tr } from "@chakra-ui/react";
import { FiActivity, FiCpu, FiHardDrive } from "react-icons/fi";
import PageHeader from "../../components/system/PageHeader";
import Panel from "../../components/system/Panel";
import StatCard from "../../components/system/StatCard";
import Sparkline from "../../components/system/Sparkline";
import StatusBadge from "../../components/system/StatusBadge";
import useInterval from "../../hooks/useInterval";
import { project, services } from "../../data/systemData";
import { formatSize } from "../../utils/format";

const HISTORY = 30;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const drift = (current, min, max, step) => clamp(current + (Math.random() - 0.5) * step, min, max);

export default function ResourceMonitor() {
  const running = services.filter((service) => service.status === "running");
  const [live, setLive] = useState(true);
  const [cpuHistory, setCpuHistory] = useState(() => Array.from({ length: HISTORY }, (_, i) => 18 + Math.sin(i / 2.4) * 6 + Math.random() * 3));
  const [memoryHistory, setMemoryHistory] = useState(() => Array.from({ length: HISTORY }, (_, i) => 1150 + Math.sin(i / 3.1) * 90 + Math.random() * 40));
  const [usage, setUsage] = useState(() => Object.fromEntries(running.map((service) => [service.id, { cpu: service.cpu, memory: service.memory }])));

  useInterval(
    () => {
      const next = Object.fromEntries(
        Object.entries(usage).map(([id, value]) => [id, { cpu: drift(value.cpu, 0.2, 90, 5), memory: drift(value.memory, 40, 900, 36) }])
      );
      setUsage(next);
      setCpuHistory((history) => [...history.slice(1), Object.values(next).reduce((total, value) => total + value.cpu, 0)]);
      setMemoryHistory((history) => [...history.slice(1), Object.values(next).reduce((total, value) => total + value.memory, 0)]);
    },
    live ? 2000 : null
  );

  const cpuNow = cpuHistory[cpuHistory.length - 1];
  const memoryNow = memoryHistory[memoryHistory.length - 1];
  const busiest = running.reduce((top, service) => ((usage[service.id]?.cpu || 0) > (usage[top.id]?.cpu || 0) ? service : top), running[0]);

  return (
    <>
      <PageHeader
        title="Resource monitor"
        description="Processor and memory consumed by each container, sampled every two seconds."
        actions={
          <Switch size="sm" isChecked={live} onChange={(event) => setLive(event.target.checked)} colorScheme="green">
            <Text fontSize="sm" ml={2}>
              {live ? "Live" : "Paused"}
            </Text>
          </Switch>
        }
      />

      <SimpleGrid columns={{ base: 1, md: 2, xl: 4 }} spacing={4} mb={6}>
        <StatCard label="CPU load" value={`${cpuNow.toFixed(1)}%`} hint="All running containers" icon={FiCpu} colorScheme="purple" />
        <StatCard label="Memory used" value={formatSize(memoryNow)} hint={`${Math.round((memoryNow / project.memoryLimitMb) * 100)}% of limit`} icon={FiHardDrive} colorScheme="orange" />
        <StatCard label="Busiest container" value={busiest?.name || "—"} hint={`${(usage[busiest?.id]?.cpu || 0).toFixed(1)}% CPU`} icon={FiActivity} colorScheme="red" />
        <StatCard label="Samples" value={`${HISTORY}`} hint="Rolling window of the last minute" />
      </SimpleGrid>

      <SimpleGrid columns={{ base: 1, xl: 2 }} spacing={4} mb={6}>
        <Panel title="CPU load" description="Percent of a single core, all containers combined">
          <Flex justify="space-between" align="baseline" mb={2}>
            <Text fontSize="2xl" fontWeight="bold" color="gray.800">
              {cpuNow.toFixed(1)}%
            </Text>
            <Text fontSize="xs" color="gray.500">
              peak {Math.max(...cpuHistory).toFixed(1)}%
            </Text>
          </Flex>
          <Sparkline data={cpuHistory} color="purple.400" max={100} height={90} />
        </Panel>

        <Panel title="Memory usage" description={`Against the ${formatSize(project.memoryLimitMb)} container limit`}>
          <Flex justify="space-between" align="baseline" mb={2}>
            <Text fontSize="2xl" fontWeight="bold" color="gray.800">
              {formatSize(memoryNow)}
            </Text>
            <Text fontSize="xs" color="gray.500">
              peak {formatSize(Math.max(...memoryHistory))}
            </Text>
          </Flex>
          <Sparkline data={memoryHistory} color="orange.400" max={project.memoryLimitMb} height={90} />
        </Panel>
      </SimpleGrid>

      <Panel title="Per container" description="Live usage for each running service">
        <TableContainer>
          <Table size="sm">
            <Thead>
              <Tr>
                <Th>Container</Th>
                <Th>Status</Th>
                <Th w="30%">CPU</Th>
                <Th w="30%">Memory</Th>
                <Th isNumeric>Memory used</Th>
              </Tr>
            </Thead>
            <Tbody>
              {running.map((service) => {
                const current = usage[service.id] || { cpu: 0, memory: 0 };
                return (
                  <Tr key={service.id}>
                    <Td>
                      <Text fontWeight="medium" color="gray.800">
                        {service.name}
                      </Text>
                      <Text fontSize="xs" color="gray.500" fontFamily="mono">
                        {service.container}
                      </Text>
                    </Td>
                    <Td>
                      <StatusBadge status={service.status} />
                    </Td>
                    <Td>
                      <HStack spacing={3}>
                        <Progress value={current.cpu} max={100} size="sm" borderRadius="full" colorScheme="purple" flex="1" />
                        <Text fontSize="xs" color="gray.600" w="46px" textAlign="right">
                          {current.cpu.toFixed(1)}%
                        </Text>
                      </HStack>
                    </Td>
                    <Td>
                      <HStack spacing={3}>
                        <Progress value={current.memory} max={1024} size="sm" borderRadius="full" colorScheme="orange" flex="1" />
                        <Text fontSize="xs" color="gray.600" w="46px" textAlign="right">
                          {Math.round((current.memory / 1024) * 100)}%
                        </Text>
                      </HStack>
                    </Td>
                    <Td isNumeric>
                      <Text fontSize="sm" color="gray.700">
                        {formatSize(current.memory)}
                      </Text>
                    </Td>
                  </Tr>
                );
              })}
            </Tbody>
          </Table>
        </TableContainer>
        <Box mt={4}>
          <Text fontSize="xs" color="gray.500">
            Memory bars are scaled to a 1 GB per-container budget.
          </Text>
        </Box>
      </Panel>
    </>
  );
}
