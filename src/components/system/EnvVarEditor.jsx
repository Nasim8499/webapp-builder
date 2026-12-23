import React, { useState } from "react";
import { HStack, IconButton, Input, Select, Table, TableContainer, Tbody, Td, Th, Thead, Tr, Tooltip } from "@chakra-ui/react";
import { FiEye, FiEyeOff, FiTrash2 } from "react-icons/fi";
import { services } from "../../data/systemData";

// Editable table shared by the configuration and environment variable pages.
export default function EnvVarEditor({ variables, setVariables, allowRemove = true }) {
  const [revealed, setRevealed] = useState({});

  const update = (index, field, value) => setVariables(variables.map((variable, i) => (i === index ? { ...variable, [field]: value } : variable)));
  const toggleReveal = (index) => setRevealed((current) => ({ ...current, [index]: !current[index] }));
  const remove = (index) => setVariables(variables.filter((_, i) => i !== index));

  return (
    <TableContainer>
      <Table size="sm">
        <Thead>
          <Tr>
            <Th>Key</Th>
            <Th>Value</Th>
            <Th w="150px">Service</Th>
            {allowRemove && <Th w="48px" />}
          </Tr>
        </Thead>
        <Tbody>
          {variables.length === 0 && (
            <Tr>
              <Td colSpan={allowRemove ? 4 : 3} color="gray.500" fontSize="sm">
                No variables yet.
              </Td>
            </Tr>
          )}
          {variables.map((variable, index) => {
            const hidden = variable.secret && !revealed[index];
            return (
              <Tr key={`${variable.key}-${index}`}>
                <Td>
                  <Input size="sm" fontFamily="mono" value={variable.key} onChange={(event) => update(index, "key", event.target.value)} />
                </Td>
                <Td>
                  <HStack spacing={1}>
                    <Input
                      size="sm"
                      fontFamily="mono"
                      type={hidden ? "password" : "text"}
                      value={variable.value}
                      onChange={(event) => update(index, "value", event.target.value)}
                    />
                    {variable.secret && (
                      <Tooltip label={hidden ? "Reveal" : "Hide"} hasArrow>
                        <IconButton
                          size="sm"
                          variant="ghost"
                          aria-label={hidden ? "Reveal value" : "Hide value"}
                          icon={hidden ? <FiEye /> : <FiEyeOff />}
                          onClick={() => toggleReveal(index)}
                        />
                      </Tooltip>
                    )}
                  </HStack>
                </Td>
                <Td>
                  <Select size="sm" value={variable.service} onChange={(event) => update(index, "service", event.target.value)}>
                    <option value="all">all</option>
                    {services.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.id}
                      </option>
                    ))}
                  </Select>
                </Td>
                {allowRemove && (
                  <Td>
                    <IconButton
                      size="sm"
                      variant="ghost"
                      colorScheme="red"
                      aria-label={`Remove ${variable.key}`}
                      icon={<FiTrash2 />}
                      onClick={() => remove(index)}
                    />
                  </Td>
                )}
              </Tr>
            );
          })}
        </Tbody>
      </Table>
    </TableContainer>
  );
}
