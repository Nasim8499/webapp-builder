import React, { useState } from "react";
import { Box, Button, Flex, HStack, SimpleGrid, Switch, Text, Tooltip, useToast, VStack } from "@chakra-ui/react";
import { FiActivity, FiHeart, FiPlay, FiZap } from "react-icons/fi";
import PageHeader from "../../components/system/PageHeader";
import Panel from "../../components/system/Panel";
import StatCard from "../../components/system/StatCard";
import StatusBadge from "../../components/system/StatusBadge";
import useInterval from "../../hooks/useInterval";
import { healthHistory, services } from "../../data/systemData";
import { formatClock } from "../../utils/format";

const tone = (value) => (value <= 80 ? "green.400" : value <= 150 ? "yellow.400" : "red.400");

const sample = (base) => Math.max(2, Math.round(base * (0.6 + Math.random() * 0.9)));

export default function HealthChecks() {
  const [checks, setChecks] = useState(() =>
    services.map((service) => ({
      ...service,
      history: healthHistory[service.id] || [],
      lastChecked: service.status === "running" ? new Date() : null,
    }))
  );
  const [auto, setAuto] = useState(false);
  const toast = useToast();

  const runCheck = (check) => {
    if (check.status !== "running") {
      toast({ title: `${check.name} is not running`, description: "Start the container to probe it.", status: "warning", duration: 2500, isClosable: true });
      return;
    }
    const value = sample(check.responseMs || 60);
    setChecks((current) =>
      current.map((item) => (item.id === check.id ? { ...item, responseMs: value, history: [...item.history.slice(1), value], lastChecked: new Date() } : item))
    );
  };

  const runAll = () => {
    setChecks((current) =>
      current.map((check) => {
        if (check.status !== "running") return check;
        const value = sample(check.responseMs || 60);
        return { ...check, responseMs: value, history: [...check.history.slice(1), value], lastChecked: new Date() };
      })
    );
  };

  useInterval(() => runAll(), auto ? 10000 : null);

  const monitored = checks.filter((check) => check.status === "running");
  const slowest = monitored.reduce((slow, check) => ((check.responseMs || 0) > (slow.responseMs || 0) ? check : slow), monitored[0]);

  return (
    <>
      <PageHeader
        title="Health checks"
        description="Probe status and response time for every service in the stack."
        actions={
          <HStack spacing={3}>
            <Switch size="sm" isChecked={auto} onChange={(event) => setAuto(event.target.checked)} colorScheme="green">
              <Text fontSize="sm" ml={2}>
                Re-check every 10s
              </Text>
            </Switch>
            <Button size="sm" leftIcon={<FiPlay />} onClick={runAll}>
              Check all
            </Button>
          </HStack>
        }
      />

      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4} mb={6}>
        <StatCard label="Monitored services" value={`${monitored.length}/${checks.length}`} hint="Health probes configured" icon={FiHeart} colorScheme="red" />
        <StatCard
          label="Passing"
          value={`${monitored.filter((check) => check.health === "healthy").length}`}
          hint="Last probe returned 200"
          icon={FiActivity}
          colorScheme="green"
        />
        <StatCard label="Slowest probe" value={slowest?.name || "—"} hint={`${slowest?.responseMs || 0} ms`} icon={FiZap} colorScheme="orange" />
      </SimpleGrid>

      <Panel title="Probes" description="Each card shows the last 24 checks; run one to refresh it.">
        <SimpleGrid columns={{ base: 1, md: 2, xl: 3 }} spacing={4}>
          {checks.map((check) => {
            const average = check.history.length ? Math.round(check.history.reduce((sum, value) => sum + value, 0) / check.history.length) : null;
            const healthy = check.status === "running";
            return (
              <Box key={check.id} borderWidth="1px" borderColor="gray.200" borderRadius="xl" p={4} bg={healthy ? "white" : "gray.50"}>
                <Flex justify="space-between" align="flex-start" gap={2} mb={3}>
                  <Box minW={0}>
                    <Text fontWeight="semibold" color="gray.800">
                      {check.name}
                    </Text>
                    <Text fontSize="xs" color="gray.500" fontFamily="mono" noOfLines={1}>
                      {check.endpoint}
                    </Text>
                  </Box>
                  <StatusBadge status={healthy ? check.health : "none"} />
                </Flex>

                <Flex align="baseline" gap={2} mb={3}>
                  <Text fontSize="2xl" fontWeight="bold" color="gray.800">
                    {healthy ? `${check.responseMs} ms` : "—"}
                  </Text>
                  {average !== null && (
                    <Text fontSize="xs" color="gray.500">
                      avg {average} ms
                    </Text>
                  )}
                </Flex>

                <HStack spacing={1} mb={3} align="flex-end" height="28px">
                  {check.history.map((value, index) => (
                    <Tooltip key={index} label={`${value} ms`} hasArrow>
                      <Box flex="1" height={`${Math.min(100, (value / 200) * 100)}%`} minH="4px" bg={tone(value)} borderRadius="sm" />
                    </Tooltip>
                  ))}
                  {check.history.length === 0 && (
                    <Text fontSize="xs" color="gray.400">
                      No samples
                    </Text>
                  )}
                </HStack>

                <Flex justify="space-between" align="center">
                  <Text fontSize="xs" color="gray.500">
                    {check.lastChecked ? `checked ${formatClock(check.lastChecked)}` : "not running"}
                  </Text>
                  <Button size="xs" variant="outline" leftIcon={<FiPlay />} onClick={() => runCheck(check)}>
                    Run check
                  </Button>
                </Flex>
              </Box>
            );
          })}
        </SimpleGrid>
        <VStack align="stretch" mt={4}>
          <Text fontSize="xs" color="gray.500">
            Bars are scaled to 200 ms; green is under 80 ms, yellow under 150 ms.
          </Text>
        </VStack>
      </Panel>
    </>
  );
}
