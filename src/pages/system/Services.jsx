import React, { useState } from "react";
import { Box, Button, HStack, SimpleGrid, Table, TableContainer, Tbody, Td, Text, Th, Thead, Tr, useToast } from "@chakra-ui/react";
import { FiPlay, FiSquare } from "react-icons/fi";
import PageHeader from "../../components/system/PageHeader";
import Panel from "../../components/system/Panel";
import StatCard from "../../components/system/StatCard";
import StatusBadge from "../../components/system/StatusBadge";
import { services } from "../../data/systemData";
import { formatSize } from "../../utils/format";

export default function Services() {
  const [items, setItems] = useState(services);
  const toast = useToast();

  const toggleService = (service) => {
    const stopping = service.status === "running";
    setItems((current) =>
      current.map((item) =>
        item.id === service.id
          ? {
              ...item,
              status: stopping ? "stopped" : "running",
              health: stopping ? "none" : "healthy",
              cpu: stopping ? 0 : 2.4,
              memory: stopping ? 0 : 128,
              uptime: stopping ? "—" : "just now",
            }
          : item
      )
    );
    toast({
      title: `${service.container} ${stopping ? "stopped" : "started"}`,
      status: stopping ? "warning" : "success",
      duration: 2500,
      isClosable: true,
    });
  };

  const running = items.filter((service) => service.status === "running");
  const restarts = items.reduce((total, service) => total + service.restarts, 0);

  return (
    <>
      <PageHeader title="Service status" description="Each service in the Docker Compose project, with its current state." />

      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4} mb={6}>
        <StatCard label="Running" value={`${running.length}`} hint={`of ${items.length} services`} icon={FiPlay} colorScheme="green" />
        <StatCard label="Stopped" value={`${items.length - running.length}`} hint="Not consuming resources" icon={FiSquare} colorScheme="gray" />
        <StatCard label="Restarts since boot" value={`${restarts}`} hint="Across the whole stack" />
      </SimpleGrid>

      <Panel title="Services" description="Start or stop a container to change its state.">
        <TableContainer>
          <Table size="sm">
            <Thead>
              <Tr>
                <Th>Service</Th>
                <Th>Image</Th>
                <Th>Ports</Th>
                <Th>Status</Th>
                <Th>Health</Th>
                <Th isNumeric>CPU</Th>
                <Th isNumeric>Memory</Th>
                <Th>Uptime</Th>
                <Th isNumeric>Restarts</Th>
                <Th />
              </Tr>
            </Thead>
            <Tbody>
              {items.map((service) => {
                const active = service.status === "running";
                return (
                  <Tr key={service.id}>
                    <Td>
                      <Text fontWeight="medium" color="gray.800">
                        {service.name}
                      </Text>
                      <Text fontSize="xs" color="gray.500">
                        {service.role}
                      </Text>
                    </Td>
                    <Td>
                      <Text fontSize="xs" fontFamily="mono" color="gray.600">
                        {service.image}
                      </Text>
                    </Td>
                    <Td>
                      <Text fontSize="xs" fontFamily="mono" color="gray.600">
                        {service.ports}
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
                    <Td>
                      <Text fontSize="sm">{service.uptime}</Text>
                    </Td>
                    <Td isNumeric>{service.restarts}</Td>
                    <Td>
                      <HStack justify="flex-end">
                        <Button
                          size="xs"
                          variant={active ? "outline" : "solid"}
                          colorScheme={active ? "red" : "green"}
                          leftIcon={active ? <FiSquare /> : <FiPlay />}
                          onClick={() => toggleService(service)}
                        >
                          {active ? "Stop" : "Start"}
                        </Button>
                      </HStack>
                    </Td>
                  </Tr>
                );
              })}
            </Tbody>
          </Table>
        </TableContainer>
        <Box mt={4}>
          <Text fontSize="xs" color="gray.500">
            Container names follow the Compose convention <Text as="span" fontFamily="mono">{items[0]?.container}</Text>.
          </Text>
        </Box>
      </Panel>
    </>
  );
}
