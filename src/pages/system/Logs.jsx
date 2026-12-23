import React, { useEffect, useRef, useState } from "react";
import { Box, Button, Flex, HStack, Select, Switch, Text, VStack } from "@chakra-ui/react";
import { FiTrash2 } from "react-icons/fi";
import PageHeader from "../../components/system/PageHeader";
import Panel from "../../components/system/Panel";
import useInterval from "../../hooks/useInterval";
import { initialLogs, logTemplates, randomLogLine, services } from "../../data/systemData";
import { formatClock } from "../../utils/format";

const LEVEL_COLORS = { info: "gray.300", warn: "yellow.300", error: "red.400" };

const LOG_SERVICES = services.filter((service) => logTemplates[service.id]);

export default function Logs() {
  const [serviceId, setServiceId] = useState("web");
  const [level, setLevel] = useState("all");
  const [streaming, setStreaming] = useState(true);
  const [linesByService, setLinesByService] = useState(() => Object.fromEntries(Object.keys(logTemplates).map((id) => [id, initialLogs(id)])));
  const [sequence, setSequence] = useState(0);
  const boxRef = useRef(null);

  useInterval(
    () => {
      const line = randomLogLine(serviceId, sequence);
      if (!line) return;
      setSequence((value) => value + 1);
      setLinesByService((current) => ({ ...current, [serviceId]: [...(current[serviceId] || []), line].slice(-200) }));
    },
    streaming ? 1200 : null
  );

  const lines = (linesByService[serviceId] || []).filter((line) => level === "all" || line.level === level);

  useEffect(() => {
    const node = boxRef.current;
    if (node && streaming) node.scrollTop = node.scrollHeight;
  }, [lines.length, streaming]);

  const clear = () => setLinesByService((current) => ({ ...current, [serviceId]: [] }));

  return (
    <>
      <PageHeader title="Container logs" description="Real-time stdout and stderr from the running containers." />

      <Panel
        title={`docker logs --follow ${serviceId}`}
        description={`${lines.length} line${lines.length === 1 ? "" : "s"} shown`}
        actions={
          <HStack spacing={3}>
            <Switch size="sm" isChecked={streaming} onChange={(event) => setStreaming(event.target.checked)} colorScheme="green">
              <Text fontSize="sm" ml={2}>
                Live
              </Text>
            </Switch>
            <Button size="xs" variant="outline" leftIcon={<FiTrash2 />} onClick={clear}>
              Clear
            </Button>
          </HStack>
        }
      >
        <Flex gap={3} mb={4} wrap="wrap">
          <Select size="sm" maxW="200px" value={serviceId} onChange={(event) => setServiceId(event.target.value)}>
            {LOG_SERVICES.map((service) => (
              <option key={service.id} value={service.id}>
                {service.name}
              </option>
            ))}
          </Select>
          <Select size="sm" maxW="160px" value={level} onChange={(event) => setLevel(event.target.value)}>
            <option value="all">All levels</option>
            <option value="info">Info</option>
            <option value="warn">Warnings</option>
            <option value="error">Errors</option>
          </Select>
        </Flex>

        <Box ref={boxRef} bg="gray.900" borderRadius="lg" p={4} maxH="58vh" overflowY="auto" fontFamily="mono" fontSize="sm">
          {lines.length === 0 ? (
            <Text color="gray.500">No output yet.</Text>
          ) : (
            <VStack align="stretch" spacing={1}>
              {lines.map((line) => (
                <Flex key={line.id} gap={3} align="baseline">
                  <Text color="gray.500" fontSize="xs" flexShrink={0}>
                    {formatClock(line.at)}
                  </Text>
                  <Text color={LEVEL_COLORS[line.level]} fontSize="xs" textTransform="uppercase" flexShrink={0} w="44px">
                    {line.level}
                  </Text>
                  <Text color="gray.100" wordBreak="break-word">
                    {line.message}
                  </Text>
                </Flex>
              ))}
            </VStack>
          )}
        </Box>
        <Text fontSize="xs" color="gray.500" mt={3}>
          Showing the last 200 lines per service. Streaming {streaming ? "is on" : "is paused"}.
        </Text>
      </Panel>
    </>
  );
}
