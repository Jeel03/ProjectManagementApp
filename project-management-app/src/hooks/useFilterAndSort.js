// src/hooks/useFilterAndSort.js
export default function useFilterAndSort(tasks) {
  const filter = ({ priority, assignee, keyword }) => {
    let t = [...tasks];

    if (priority) t = t.filter((x) => x.priority === priority);
    if (assignee) t = t.filter((x) => x.assignee === assignee);
    if (keyword) t = t.filter((x) => x.title.toLowerCase().includes(keyword.toLowerCase()));

    return t;
  };

  const sort = (by) => {
    const sorted = [...tasks];
    if (by === "priority") sorted.sort((a, b) => a.priority.localeCompare(b.priority));
    if (by === "due") sorted.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
    return sorted;
  };

  return { filter, sort };
}
