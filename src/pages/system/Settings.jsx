import React, { useState } from "react";
import { Box, Button, Flex, HStack, Icon, Input, SimpleGrid, Text, useToast } from "@chakra-ui/react";
import { FiCheck, FiEdit2, FiKey, FiSave, FiX } from "react-icons/fi";
import { Link as RouterLink } from "react-router-dom";
import { Link as ChakraLink } from "@chakra-ui/react";
import PageHeader from "../../components/system/PageHeader";
import Panel from "../../components/system/Panel";
import StatusBadge from "../../components/system/StatusBadge";
import EnvVarEditor from "../../components/system/EnvVarEditor";
import { envVars, project, secrets } from "../../data/systemData";
import { formatDateTime } from "../../utils/format";

const PROJECT_FIELDS = [
  { label: "Compose project", value: project.composeProject },
  { label: "Docker network", value: project.network },
  { label: "Environment", value: project.environment },
  { label: "Current version", value: project.version },
];

export default function Settings() {
  const [variables, setVariables] = useState(envVars);
  const [credentials, setCredentials] = useState(secrets);
  const [editing, setEditing] = useState(null);
  const [draftValue, setDraftValue] = useState("");
  const toast = useToast();

  const saveVariables = () => {
    toast({ title: "Environment saved", description: "Containers pick the new values up on their next restart.", status: "success", duration: 3000, isClosable: true });
  };

  const startEdit = (name) => {
    setEditing(name);
    setDraftValue("");
  };

  const cancelEdit = () => {
    setEditing(null);
    setDraftValue("");
  };

  const saveCredential = (name) => {
    const value = draftValue.trim();
    if (!value) {
      toast({ title: "Enter the new credential value", status: "warning", duration: 2500, isClosable: true });
      return;
    }
    setCredentials((current) =>
      current.map((credential) =>
        credential.name === name
          ? {
              ...credential,
              value,
              masked: `${value.slice(0, 4)}••••${value.slice(-4)}`,
              updated: new Date().toISOString().slice(0, 10),
              status: "active",
            }
          : credential
      )
    );
    cancelEdit();
    toast({ title: `${name} updated`, status: "success", duration: 2500, isClosable: true });
  };

  return (
    <>
      <PageHeader title="Configuration" description="Project settings, environment variables and the credentials the services use." />

      <Panel title="Project" description={`Last deployment ${formatDateTime(project.lastDeployedAt)}`} mb={4}>
        <SimpleGrid columns={{ base: 1, md: 2, xl: 4 }} spacing={4}>
          {PROJECT_FIELDS.map((field) => (
            <Box key={field.label} bg="gray.50" borderRadius="lg" p={3}>
              <Text fontSize="xs" color="gray.500" textTransform="uppercase" letterSpacing="wide">
                {field.label}
              </Text>
              <Text fontSize="sm" fontWeight="medium" fontFamily="mono" color="gray.800" mt={1} wordBreak="break-all">
                {field.value}
              </Text>
            </Box>
          ))}
        </SimpleGrid>
      </Panel>

      <Panel
        title="Environment variables"
        description="Injected into the containers when they start"
        mb={4}
        actions={
          <HStack spacing={2}>
            <ChakraLink as={RouterLink} to="/environment-variables" fontSize="sm" color="blue.600" fontWeight="medium">
              Full editor
            </ChakraLink>
            <Button size="xs" colorScheme="blue" leftIcon={<FiSave />} onClick={saveVariables}>
              Save
            </Button>
          </HStack>
        }
      >
        <EnvVarEditor variables={variables} setVariables={setVariables} allowRemove={false} />
      </Panel>

      <Panel title="External credentials" description="Keys used by the services to reach third-party APIs">
        <Flex direction="column" gap={3}>
          {credentials.map((credential) => (
            <Flex key={credential.name} bg="gray.50" borderRadius="lg" p={4} gap={4} align={{ base: "flex-start", md: "center" }} direction={{ base: "column", md: "row" }}>
              <HStack spacing={3} flex="1" minW={0}>
                <Flex bg="white" borderWidth="1px" borderColor="gray.200" boxSize={9} align="center" justify="center" borderRadius="md" flexShrink={0}>
                  <Icon as={FiKey} boxSize={4} color="gray.500" />
                </Flex>
                <Box minW={0}>
                  <HStack spacing={2} wrap="wrap">
                    <Text fontWeight="medium" fontSize="sm" color="gray.800" fontFamily="mono">
                      {credential.name}
                    </Text>
                    <StatusBadge status={credential.status} />
                  </HStack>
                  <Text fontSize="xs" color="gray.500" mt={1}>
                    {credential.provider} · used by {credential.usedBy} · updated {credential.updated}
                  </Text>
                </Box>
              </HStack>

              {editing === credential.name ? (
                <HStack spacing={2} flex="1" w={{ base: "100%", md: "auto" }}>
                  <Input
                    size="sm"
                    type="password"
                    fontFamily="mono"
                    placeholder="New value"
                    value={draftValue}
                    onChange={(event) => setDraftValue(event.target.value)}
                    autoFocus
                  />
                  <Button size="sm" colorScheme="green" leftIcon={<FiCheck />} onClick={() => saveCredential(credential.name)}>
                    Save
                  </Button>
                  <Button size="sm" variant="ghost" leftIcon={<FiX />} onClick={cancelEdit}>
                    Cancel
                  </Button>
                </HStack>
              ) : (
                <HStack spacing={3}>
                  <Text fontSize="sm" fontFamily="mono" color="gray.600">
                    {credential.masked}
                  </Text>
                  <Button size="xs" variant="outline" leftIcon={<FiEdit2 />} onClick={() => startEdit(credential.name)}>
                    Replace
                  </Button>
                </HStack>
              )}
            </Flex>
          ))}
        </Flex>
        <Text fontSize="xs" color="gray.500" mt={4}>
          Values are never displayed after saving — only the masked preview. Rotate a key here and the services pick it up on their next restart.
        </Text>
      </Panel>
    </>
  );
}
