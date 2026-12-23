import React, { useState } from "react";
import { Alert, AlertDescription, AlertIcon, Button, Flex, HStack, Input, Select, useToast } from "@chakra-ui/react";
import { FiPlus, FiRotateCcw, FiSave } from "react-icons/fi";
import PageHeader from "../../components/system/PageHeader";
import Panel from "../../components/system/Panel";
import EnvVarEditor from "../../components/system/EnvVarEditor";
import { envVars } from "../../data/systemData";

export default function EnvironmentVariables() {
  const [variables, setVariables] = useState(envVars);
  const [draft, setDraft] = useState({ key: "", value: "", service: "all", secret: false });
  const [saved, setSaved] = useState(true);
  const toast = useToast();

  const update = (next) => {
    setVariables(next);
    setSaved(false);
  };

  const addVariable = () => {
    if (!draft.key.trim()) {
      toast({ title: "Give the variable a key first", status: "warning", duration: 2500, isClosable: true });
      return;
    }
    update([...variables, { ...draft, key: draft.key.trim() }]);
    setDraft({ key: "", value: "", service: "all", secret: false });
  };

  const save = () => {
    setSaved(true);
    toast({ title: "Environment variables saved", description: "Containers pick the new values up on their next restart.", status: "success", duration: 3000, isClosable: true });
  };

  const reset = () => {
    setVariables(envVars);
    setSaved(true);
    toast({ title: "Reverted to the last applied values", status: "info", duration: 2500, isClosable: true });
  };

  return (
    <>
      <PageHeader
        title="Environment variables"
        description="Values injected into the containers at start-up. Secret values stay masked until revealed."
        actions={
          <HStack spacing={2}>
            <Button size="sm" variant="outline" leftIcon={<FiRotateCcw />} onClick={reset}>
              Revert
            </Button>
            <Button size="sm" colorScheme="blue" leftIcon={<FiSave />} onClick={save} isDisabled={saved}>
              Save changes
            </Button>
          </HStack>
        }
      />

      {!saved && (
        <Alert status="warning" borderRadius="lg" mb={4}>
          <AlertIcon />
          <AlertDescription fontSize="sm">You have unsaved changes to the environment.</AlertDescription>
        </Alert>
      )}

      <Panel title="Variables" description={`${variables.length} variables across ${new Set(variables.map((variable) => variable.service)).size} scopes`} mb={4}>
        <EnvVarEditor variables={variables} setVariables={update} />
      </Panel>

      <Panel title="Add a variable" description="New values apply to the selected service on restart.">
        <Flex gap={3} wrap="wrap" align="center">
          <Input size="sm" maxW="220px" fontFamily="mono" placeholder="KEY" value={draft.key} onChange={(event) => setDraft({ ...draft, key: event.target.value })} />
          <Input size="sm" maxW="280px" fontFamily="mono" placeholder="value" value={draft.value} onChange={(event) => setDraft({ ...draft, value: event.target.value })} />
          <Select size="sm" maxW="150px" value={draft.service} onChange={(event) => setDraft({ ...draft, service: event.target.value })}>
            <option value="all">all</option>
            <option value="web">web</option>
            <option value="api">api</option>
            <option value="worker">worker</option>
            <option value="db">db</option>
            <option value="cache">cache</option>
          </Select>
          <Select size="sm" maxW="150px" value={draft.secret ? "secret" : "plain"} onChange={(event) => setDraft({ ...draft, secret: event.target.value === "secret" })}>
            <option value="plain">Plain value</option>
            <option value="secret">Secret</option>
          </Select>
          <Button size="sm" leftIcon={<FiPlus />} onClick={addVariable}>
            Add
          </Button>
        </Flex>
      </Panel>
    </>
  );
}
