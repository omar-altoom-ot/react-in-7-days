export function moduleProgress({ id, concepts }, progress, taskItems) {
  if (!concepts.length) return 0
  const completedConcepts = concepts.filter((concept) => progress.concepts[concept]).length
  const completedTasks = taskItems.filter((_, index) => progress.tasks[id]?.[index]).length
  return (completedConcepts + completedTasks) / (concepts.length + taskItems.length)
}
