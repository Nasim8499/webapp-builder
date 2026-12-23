import React, { useState } from "react";
import { Box, Button, HStack, Progress, SimpleGrid, Table, TableContainer, Tbody, Td, Text, Th, Thead, Tooltip, Tr, useToast } from "@chakra-ui/react";
import { FiHardDrive, FiLayers, FiTrash2 } from "react-icons/fi";
import PageHeader from "../../components/system/PageHeader";
import Panel from "../../components/system/Panel";
import StatCard from "../../components/system/StatCard";
import StatusBadge from "../../components/system/StatusBadge";
import { volumes } from "../../data/systemData";
import { formatSize } from "../../utils/format";

const STORAGE_BUDGET_MB = 8192;

export default function Volumes() {
  const [items, setItems] = useState(volumes);
  const toast = useToast();

  const total = items.reduce((sum, volume) => sum + volume.size, 0);
  const unused = items.filter((volume) => volume.status === "unused");
  const reclaimable = unused.reduce((sum, volume) => sum + volume.size, 0);

  const prune = () => {
    if (unused.length === 0) return;
    setItems((current) => current.filter((volume) => volume.status !== "unused"));
    toast({ title: `Pruned ${unused.length} unused volume${unused.length > 1 ? "s" : ""}`, description: `${formatSize(reclaimable)} reclaimed.`, status: "success", duration: 3000, isClosable: true });
  };

  const remove = (volume) => {
    setItems((current) => current.filter((item) => item.name !== volume.name));
    toast({ title: `${volume.name} removed`, status: "info", duration: 2500, isClosable: true });
  };

  return (
    <>
      <PageHeader
        title="Volume manager"
        description="Persistent storage attached to the containers."
        actions={
          <Button size="sm" variant="outline" leftIcon={<FiTrash2 />} onClick={prune} isDisabled={unused.length === 0}>
            Prune unused ({unused.length})
          </Button>
        }
      />

      <SimpleGrid columns={{ base: 1, md: 2, xl: 4 }} spacing={4} mb={6}>
        <StatCard label="Volumes" value={`${items.length}`} hint={`${items.length - unused.length} in use`} icon={FiLayers} />
        <StatCard label="Storage used" value={formatSize(total)} hint={`of ${formatSize(STORAGE_BUDGET_MB)} on the volume pool`} icon={FiHardDrive} colorScheme="orange" />
        <StatCard label="Unused" value={`${unused.length}`} hint="Safe to prune" colorScheme="gray" />
        <StatCard label="Reclaimable" value={formatSize(reclaimable)} hint="From unused volumes" colorScheme="green" />
      </SimpleGrid>

      <Panel title="Volumes" description="Named volumes created by Compose">
        <Progress value={(total / STORAGE_BUDGET_MB) * 100} size="sm" borderRadius="full" colorScheme="orange" mb={4} />
        <TableContainer>
          <Table size="sm">
            <Thead>
              <Tr>
                <Th>Name</Th>
                <Th>Mount point</Th>
                <Th>Driver</Th>
                <Th>Attached to</Th>
                <Th>Status</Th>
                <Th isNumeric>Size</Th>
                <Th>Created</Th>
                <Th />
              </Tr>
            </Thead>
            <Tbody>
              {items.map((volume) => {
                const inUse = volume.status === "in use";
                return (
                  <Tr key={volume.name}>
                    <Td>
                      <Text fontWeight="medium" fontFamily="mono" fontSize="sm" color="gray.800">
                        {volume.name}
                      </Text>
                    </Td>
                    <Td>
                      <Text fontSize="xs" fontFamily="mono" color="gray.600">
                        {volume.mountpoint}
                      </Text>
                    </Td>
                    <Td>
                      <Text fontSize="sm" color="gray.600">
                        {volume.driver}
                      </Text>
                    </Td>
                    <Td>
                      <Text fontSize="sm" color="gray.600">
                        {volume.attachedTo || "—"}
                      </Text>
                    </Td>
                    <Td>
                      <StatusBadge status={volume.status} />
                    </Td>
                    <Td isNumeric>
                      <Text fontSize="sm" color="gray.700">
                        {formatSize(volume.size)}
                      </Text>
                    </Td>
                    <Td>
                      <Text fontSize="sm" color="gray.600">
                        {volume.created}
                      </Text>
                    </Td>
                    <Td>
                      <HStack justify="flex-end">
                        <Tooltip label={inUse ? "Detach the container before removing this volume" : "Remove volume"} hasArrow>
                          <Box>
                            <Button size="xs" variant="ghost" colorScheme="red" leftIcon={<FiTrash2 />} onClick={() => remove(volume)} isDisabled={inUse}>
                              Remove
                            </Button>
                          </Box>
                        </Tooltip>
                      </HStack>
                    </Td>
                  </Tr>
                );
              })}
              {items.length === 0 && (
                <Tr>
                  <Td colSpan={8}>
                    <Text fontSize="sm" color="gray.500">
                      No volumes left.
                    </Text>
                  </Td>
                </Tr>
              )}
            </Tbody>
          </Table>
        </TableContainer>
        <Text fontSize="xs" color="gray.500" mt={4}>
          Removing a volume deletes its data permanently. Volumes attached to a running container stay locked.
        </Text>
      </Panel>
    </>
  );
}
