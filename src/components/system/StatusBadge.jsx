import React from "react";
import { Badge } from "@chakra-ui/react";

const STATUS = {
  running: { label: "Running", scheme: "green" },
  healthy: { label: "Healthy", scheme: "green" },
  success: { label: "Success", scheme: "green" },
  up: { label: "Up", scheme: "green" },
  active: { label: "Active", scheme: "green" },
  "in use": { label: "In use", scheme: "blue" },
  starting: { label: "Starting", scheme: "blue" },
  restarting: { label: "Restarting", scheme: "orange" },
  degraded: { label: "Degraded", scheme: "orange" },
  warning: { label: "Warning", scheme: "orange" },
  expiring: { label: "Expiring", scheme: "orange" },
  stopped: { label: "Stopped", scheme: "gray" },
  unused: { label: "Unused", scheme: "gray" },
  none: { label: "Not monitored", scheme: "gray" },
  failed: { label: "Failed", scheme: "red" },
  unhealthy: { label: "Unhealthy", scheme: "red" },
  down: { label: "Down", scheme: "red" },
  rolled_back: { label: "Rolled back", scheme: "purple" },
};

export default function StatusBadge({ status, ...rest }) {
  const meta = STATUS[status] || { label: status, scheme: "gray" };
  return (
    <Badge colorScheme={meta.scheme} borderRadius="full" px={2} textTransform="none" {...rest}>
      {meta.label}
    </Badge>
  );
}
