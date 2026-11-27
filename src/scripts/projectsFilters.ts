import { translate } from "../i18n/translations";

type ProjectDataItem = {
  element: Element;
  title: string;
  description: string;
  tags: string[];
};

export function initProjectsFilters(): void {
  const searchInput = document.getElementById("search");
  const projectsGrid = document.getElementById("projectsGrid");
  const resetButton = document.getElementById("resetFilters");
  const tagCheckboxes = document.querySelectorAll(".tag-checkbox");
  const count = document.getElementById("project-count");
  const empty = document.getElementById("projects-empty");
  const clearEmptyButton = document.getElementById("clearEmptyFilters");

  if (!(searchInput instanceof HTMLInputElement)) return;
  if (!(projectsGrid instanceof HTMLElement)) return;
  if (!(resetButton instanceof HTMLButtonElement)) return;

  const parsedCheckboxes = Array.from(tagCheckboxes).filter(
    (checkbox): checkbox is HTMLInputElement =>
      checkbox instanceof HTMLInputElement
  );

  const projectsData: ProjectDataItem[] = Array.from(projectsGrid.children).map(
    (child) => ({
      element: child,
      title: [child.getAttribute("data-search-title") || "", translate(child.getAttribute("data-search-title") || "", "es")].join(" ").toLowerCase(),
      description: [child.getAttribute("data-search-description") || "", translate(child.getAttribute("data-search-description") || "", "es")].join(" ").toLowerCase(),
      tags: Array.from(child.querySelectorAll("[data-tag]")).map(
        (tag) => tag.getAttribute("data-tag")?.toLowerCase() || ""
      ),
    })
  );

  const filterProjects = () => {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const selectedTags = parsedCheckboxes
      .filter((checkbox) => checkbox.checked)
      .map((checkbox) => checkbox.value.toLowerCase());

    let visibleCount = 0;
    projectsData.forEach((project) => {
      const matchesSearch =
        project.title.includes(searchTerm) ||
        project.description.includes(searchTerm);
      const matchesTags =
        selectedTags.length === 0 ||
        selectedTags.every((tag) => project.tags.includes(tag));

      const wrapper = project.element.closest(".project-wrapper");
      if (matchesSearch && matchesTags) visibleCount += 1;
      if (wrapper) {
        wrapper.classList.toggle("hidden", !(matchesSearch && matchesTags));
      }
    });
    if (count) count.textContent = `${visibleCount} of ${projectsData.length} projects`;
    if (empty instanceof HTMLElement) empty.hidden = visibleCount !== 0;
  };

  const updateTagLabel = (checkbox: HTMLInputElement) => {
    const label = checkbox.nextElementSibling;
    if (!(label instanceof HTMLElement)) return;
    label.classList.toggle("tag-label-active", checkbox.checked);
  };

  const resetFilters = () => {
    searchInput.value = "";
    parsedCheckboxes.forEach((checkbox) => {
      checkbox.checked = false;
      updateTagLabel(checkbox);
    });
    filterProjects();
  };

  searchInput.addEventListener("input", filterProjects);
  resetButton.addEventListener("click", resetFilters);
  clearEmptyButton?.addEventListener("click", () => {
    resetFilters();
    searchInput.focus();
  });
  parsedCheckboxes.forEach((checkbox) => {
    updateTagLabel(checkbox);
    checkbox.addEventListener("change", () => {
      updateTagLabel(checkbox);
      filterProjects();
    });
  });
  filterProjects();
}
