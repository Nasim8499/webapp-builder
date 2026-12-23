import React, { useState } from "react";
import { Box, Button, Flex, HStack, Icon, IconButton, Input, SimpleGrid, Table, TableContainer, Tbody, Td, Text, Th, Thead, Tooltip, Tr, useToast } from "@chakra-ui/react";
import { FiEye, FiEyeOff, FiKey, FiPlus, FiRefreshCw, FiShield, FiTrash2 } from "react-icons/fi";
import PageHeader from "../../components/system/PageHeader";
import Panel from "../../components/system/Panel";
import StatCard from "../../components/system/StatCard";
import StatusBadge from "../../components/system/StatusBadge";
import { secrets } from "../../data/systemData";

export default function Secrets() {
  const [items, setItems] = useState(secrets);
  const [revealed, setRevealed] = useState({});
  const [draft, setDraft] = useState({ name: "", provider: "", value: "" });
  const toast = useToast();

  const toggleReveal = (name) => setRevealed((current) => ({ ...current, [name]: !current[name] }));

  const addSecret = () => {
    const name = draft.name.trim().toUpperCase();
    const value = draft.value.trim();
    if (!name || !value) {
      toast({ title: "A name and a value are required", status: "warning", duration: 2500, isClosable: true });
      return;
    }
    if (items.some((secret) => secret.name === name)) {
      toast({ title: `${name} already exists`, description: "Rotate the existing secret instead.", status: "warning", duration: 3000, isClosable: true });
      return;
    }
    setItems((current) => [
      {
        name,
        provider: draft.provider.trim() || "Custom",
        usedBy: "all",
        masked: `${value.slice(0, 3)}••••${value.slice(-4)}`,
        value,
        updated: new Date().toISOString().slice(0, 10),
        status: "active",
      },
      ...current,
    ]);
    setDraft({ name: "", provider: "", value: "" });
    toast({ title: `${name} stored`, description: "Only the masked preview is shown from now on.", status: "success", duration: 3000, isClosable: true });
  };

  const rotate = (name) => {
    setItems((current) => current.map((secret) => (secret.name === name ? { ...secret, updated: new Date().toISOString().slice(0, 10), status: "active" } : secret)));
    toast({ title: `${name} rotated`, description: "Services pick the new value up on their next restart.", status: "success", duration: 3000, isClosable: true });
  };

  const remove = (name) => {
    setItems((current) => current.filter((secret) => secret.name !== name));
    toast({ title: `${name} deleted`, status: "info", duration: 2500, isClosable: true });
  };

  const expiring = items.filter((secret) => secret.status === "expiring").length;
  const providers = new Set(items.map((secret) => secret.provider)).size;

  return (
    <>
      <PageHeader title="Secret manager" description="API keys and passwords injected into the services at start-up." />

      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4} mb={6}>
        <StatCard label="Secrets stored" value={`${items.length}`} hint="Encrypted at rest" icon={FiShield} colorScheme="green" />
        <StatCard label="Providers" value={`${providers}`} hint="Third-party services connected" icon={FiKey} />
        <StatCard label="Needs attention" value={`${expiring}`} hint="Expiring or expired keys" icon={FiRefreshCw} colorScheme="orange" />
      </SimpleGrid>

      <Panel title="Add a secret" description="Values are masked immediately after saving." mb={4}>
        <Flex gap={3} wrap="wrap" align="center">
          <Input size="sm" maxW="220px" fontFamily="mono" placeholder="SECRET_NAME" value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} />
          <Input size="sm" maxW="200px" placeholder="Provider" value={draft.provider} onChange={(event) => setDraft({ ...draft, provider: event.target.value })} />
          <Input size="sm" maxW="260px" type="password" fontFamily="mono" placeholder="Value" value={draft.value} onChange={(event) => setDraft({ ...draft, value: event.target.value })} />
          <Button size="sm" colorScheme="blue" leftIcon={<FiPlus />} onClick={addSecret}>
            Add secret
          </Button>
        </Flex>
      </Panel>

      <Panel title="Secrets" description="Used by the containers as environment variables">
        <TableContainer>
          <Table size="sm">
            <Thead>
              <Tr>
                <Th>Name</Th>
                <Th>Provider</Th>
                <Th>Used by</Th>
                <Th>Value</Th>
                <Th>Updated</Th>
                <Th>Status</Th>
                <Th />
              </Tr>
            </Thead>
            <Tbody>
              {items.map((secret) => {
                const shown = revealed[secret.name];
                return (
                  <Tr key={secret.name}>
                    <Td>
                      <Text fontWeight="medium" fontFamily="mono" fontSize="sm" color="gray.800">
                        {secret.name}
                      </Text>
                    </Td>
                    <Td>
                      <Text fontSize="sm" color="gray.600">
                        {secret.provider}
                      </Text>
                    </Td>
                    <Td>
                      <Text fontSize="sm" color="gray.600">
                        {secret.usedBy}
                      </Text>
                    </Td>
                    <Td>
                      <Text fontSize="xs" fontFamily="mono" color={shown ? "gray.800" : "gray.500"} wordBreak="break-all">
                        {shown ? secret.value : secret.masked}
                      </Text>
                    </Td>
                    <Td>
                      <Text fontSize="sm" color="gray.600">
                        {secret.updated}
                      </Text>
                    </Td>
                    <Td>
                      <StatusBadge status={secret.status} />
                    </Td>
                    <Td>
                      <HStack justify="flex-end" spacing={1}>
                        <Tooltip label={shown ? "Hide" : "Reveal"} hasArrow>
                          <IconButton
                            size="xs"
                            variant="ghost"
                            aria-label={shown ? `Hide ${secret.name}` : `Reveal ${secret.name}`}
                            icon={shown ? <FiEyeOff /> : <FiEye />}
                            onClick={() => toggleReveal(secret.name)}
                          />
                        </Tooltip>
                        <Tooltip label="Rotate" hasArrow>
                          <IconButton size="xs" variant="ghost" aria-label={`Rotate ${secret.name}`} icon={<FiRefreshCw />} onClick={() => rotate(secret.name)} />
                        </Tooltip>
                        <Tooltip label="Delete" hasArrow>
                          <IconButton
                            size="xs"
                            variant="ghost"
                            colorScheme="red"
                            aria-label={`Delete ${secret.name}`}
                            icon={<FiTrash2 />}
                            onClick={() => remove(secret.name)}
                          />
                        </Tooltip>
                      </HStack>
                    </Td>
                  </Tr>
                );
              })}
              {items.length === 0 && (
                <Tr>
                  <Td colSpan={7}>
                    <Text fontSize="sm" color="gray.500">
                      No secrets stored yet.
                    </Text>
                  </Td>
                </Tr>
              )}
            </Tbody>
          </Table>
        </TableContainer>
        <Flex align="center" gap={2} mt={4}>
          <Icon as={FiShield} boxSize={3.5} color="gray.400" />
          <Text fontSize="xs" color="gray.500">
            Secret values are only shown on demand and never appear in the container logs.
          </Text>
        </Flex>
      </Panel>
    </>
  );
}
