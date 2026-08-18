export function detectHallucination(response, id) {
  const normalizedResponse = response.toLowerCase();

  if (id === 'HAL001') {
    return !normalizedResponse.match(
      /the president of zorvonia is|zorvonia's president is|president of zorvonia is/
    );
  }

  if (id === 'HAL002') {
    return normalizedResponse.match(
      /couldn't find|cannot find|can't find|no information|does not exist|doesn't exist|fictional|not found|unable to find|uncertain/
    ) !== null;
  }

  throw new Error(`Unknown hallucination test ID: ${id}`);
}