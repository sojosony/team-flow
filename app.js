"use strict";

const STORAGE_KEY = "teamflow.dashboard.sample-data";

const INITIAL_DASHBOARD_DATA = {
  projects: [
    {
      id: "project-atlas",
      name: "Website Relaunch",
      status: "Active",
      updatedAt: "2026-12-14T09:20:00",
      owner: "Maya Chen",
      progress: 72,
      dueDate: "2027-01-15",
    },
    {
      id: "project-onboarding",
      name: "Client Onboarding Portal",
      status: "Active",
      updatedAt: "2026-12-13T15:10:00",
      owner: "Jordan Lee",
      progress: 54,
      dueDate: "2027-02-01",
    },
    {
      id: "project-mobile",
      name: "Mobile App Refresh",
      status: "Active",
      updatedAt: "2026-12-12T11:30:00",
      owner: "Riley Patel",
      progress: 38,
      dueDate: "2027-02-20",
    },
    {
      id: "project-brand",
      name: "Brand System",
      status: "Completed",
      updatedAt: "2026-12-11T16:10:00",
      owner: "Taylor Brooks",
      progress: 100,
      dueDate: "2026-12-11",
    },
  ],
  tasks: [
    {
      id: "task-launch-content",
      title: "Confirm launch content",
      projectId: "project-atlas",
      status: "In progress",
    },
    {
      id: "task-analytics",
      title: "Review analytics events",
      projectId: "project-atlas",
      status: "Completed",
    },
    {
      id: "task-page-designs",
      title: "Approve page designs",
      projectId: "project-atlas",
      status: "Completed",
    },
    {
      id: "task-onboarding-map",
      title: "Map onboarding steps",
      projectId: "project-onboarding",
      status: "In progress",
    },
    {
      id: "task-help-content",
      title: "Finalize help content",
      projectId: "project-onboarding",
      status: "To do",
    },
    {
      id: "task-app-navigation",
      title: "Review app navigation",
      projectId: "project-mobile",
      status: "Completed",
    },
    {
      id: "task-store-screenshots",
      title: "Prepare store screenshots",
      projectId: "project-mobile",
      status: "In progress",
    },
    {
      id: "task-brand-assets",
      title: "Archive source assets",
      projectId: "project-brand",
      status: "To do",
    },
  ],
  activities: [
    {
      id: "activity-launch-timeline",
      actor: "Maya Chen",
      action: "updated the launch timeline",
      relatedType: "Project",
      relatedId: "project-atlas",
      occurredAt: "2026-12-14T09:20:00",
    },
    {
      id: "activity-page-designs",
      actor: "Jordan Lee",
      action: "completed Approve page designs",
      relatedType: "Task",
      relatedId: "task-page-designs",
      occurredAt: "2026-12-13T14:30:00",
    },
    {
      id: "activity-mobile-progress",
      actor: "Riley Patel",
      action: "updated Mobile App Refresh progress",
      relatedType: "Project",
      relatedId: "project-mobile",
      occurredAt: "2026-12-12T11:30:00",
    },
    {
      id: "activity-brand-complete",
      actor: "Taylor Brooks",
      action: "completed Brand System",
      relatedType: "Project",
      relatedId: "project-brand",
      occurredAt: "2026-12-11T16:10:00",
    },
  ],
  profile: {
    displayName: "Alex Morgan",
    initials: "AM",
    role: "Project Manager",
  },
};

let dashboardData;

class DashboardStorageError extends Error {
  constructor(message, cause) {
    super(message);
    this.name = "DashboardStorageError";
    this.cause = cause;
  }
}

function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasText(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function hasValidDate(value) {
  return hasText(value) && !Number.isNaN(new Date(value).getTime());
}

function assertValidDashboardData(data) {
  const isValidShape =
    isRecord(data) &&
    Array.isArray(data.projects) &&
    Array.isArray(data.tasks) &&
    Array.isArray(data.activities) &&
    isRecord(data.profile);

  if (!isValidShape) {
    throw new TypeError("Stored TeamFlow dashboard data has an invalid shape.");
  }

  const projectIds = new Set();
  const validProjects = data.projects.every((project) => {
    const isValidProject =
      isRecord(project) &&
      hasText(project.id) &&
      hasText(project.name) &&
      ["Active", "Completed"].includes(project.status) &&
      hasValidDate(project.updatedAt) &&
      hasText(project.owner) &&
      Number.isFinite(project.progress) &&
      project.progress >= 0 &&
      project.progress <= 100 &&
      hasValidDate(project.dueDate) &&
      !projectIds.has(project.id);

    if (isValidProject) {
      projectIds.add(project.id);
    }

    return isValidProject;
  });

  const taskIds = new Set();
  const validTasks = data.tasks.every((task) => {
    const isValidTask =
      isRecord(task) &&
      hasText(task.id) &&
      hasText(task.title) &&
      projectIds.has(task.projectId) &&
      ["To do", "In progress", "Completed"].includes(task.status) &&
      !taskIds.has(task.id);

    if (isValidTask) {
      taskIds.add(task.id);
    }

    return isValidTask;
  });

  const activityIds = new Set();
  const validActivities = data.activities.every((activity) => {
    const relatedIds =
      activity && activity.relatedType === "Project"
        ? projectIds
        : taskIds;
    const isValidActivity =
      isRecord(activity) &&
      hasText(activity.id) &&
      hasText(activity.actor) &&
      hasText(activity.action) &&
      ["Project", "Task"].includes(activity.relatedType) &&
      relatedIds.has(activity.relatedId) &&
      hasValidDate(activity.occurredAt) &&
      !activityIds.has(activity.id);

    if (isValidActivity) {
      activityIds.add(activity.id);
    }

    return isValidActivity;
  });

  const validProfile =
    hasText(data.profile.displayName) &&
    hasText(data.profile.initials) &&
    data.profile.initials.length <= 3 &&
    hasText(data.profile.role);

  if (!validProjects || !validTasks || !validActivities || !validProfile) {
    throw new TypeError("Stored TeamFlow dashboard data failed validation.");
  }
}

const dashboardStorage = {
  load() {
    let serializedData = this.read();

    if (serializedData === null) {
      this.save(INITIAL_DASHBOARD_DATA);
      serializedData = this.read();
    }

    if (serializedData === null) {
      throw new DashboardStorageError(
        "TeamFlow dashboard data was not saved to LocalStorage.",
      );
    }

    let data;
    try {
      data = JSON.parse(serializedData);
    } catch (error) {
      if (!(error instanceof SyntaxError)) {
        throw error;
      }

      throw new DashboardStorageError(
        `Stored TeamFlow sample data is invalid. Clear the "${STORAGE_KEY}" LocalStorage entry and reload.`,
        error,
      );
    }

    try {
      assertValidDashboardData(data);
    } catch (error) {
      if (!(error instanceof TypeError)) {
        throw error;
      }

      throw new DashboardStorageError(
        `Stored TeamFlow sample data failed validation. Clear the "${STORAGE_KEY}" LocalStorage entry and reload.`,
        error,
      );
    }

    return data;
  },

  read() {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      if (!(error instanceof DOMException)) {
        throw error;
      }

      throw new DashboardStorageError(
        "TeamFlow cannot access temporary LocalStorage for this page.",
        error,
      );
    }
  },

  save(data) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      if (!(error instanceof DOMException)) {
        throw error;
      }

      throw new DashboardStorageError(
        "TeamFlow could not save its sample data to LocalStorage.",
        error,
      );
    }
  },
};

function getDashboardSummary() {
  return {
    totalProjects: dashboardData.projects.length,
    activeProjects: dashboardData.projects.filter(
      (project) => project.status === "Active",
    ).length,
    totalTasks: dashboardData.tasks.length,
    completedTasks: dashboardData.tasks.filter(
      (task) => task.status === "Completed",
    ).length,
  };
}

function newestFirst(items, dateField) {
  return items
    .map((item, index) => ({ item, index }))
    .sort((left, right) => {
      const timeDifference =
        new Date(right.item[dateField]).getTime() -
        new Date(left.item[dateField]).getTime();

      return timeDifference || left.index - right.index;
    })
    .map(({ item }) => item);
}

function getRecentProjects() {
  return newestFirst(dashboardData.projects, "updatedAt");
}

function getRecentActivities() {
  return newestFirst(dashboardData.activities, "occurredAt");
}

function requireElement(selector) {
  const element = document.querySelector(selector);

  if (!element) {
    throw new Error(`Required dashboard element not found: ${selector}`);
  }

  return element;
}

function createTextElement(tagName, className, text) {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = text;
  return element;
}

function formatDisplayDate(value) {
  const date = value.length === 10 ? new Date(`${value}T12:00:00`) : new Date(value);

  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid sample date: ${value}`);
  }

  return new Intl.DateTimeFormat(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function createStatusBadge(status) {
  const badge = createTextElement(
    "span",
    `status-badge status-badge--${status.toLowerCase()}`,
    status,
  );

  return badge;
}

function createProjectCard(project) {
  const card = document.createElement("article");
  card.className = "project-row";

  const projectMain = document.createElement("div");
  projectMain.className = "project-main";

  const marker = createTextElement(
    "span",
    "project-marker",
    project.name.slice(0, 1).toUpperCase(),
  );
  marker.setAttribute("aria-hidden", "true");

  const projectDetails = document.createElement("div");
  projectDetails.className = "project-details";
  projectDetails.append(
    createTextElement("h3", "project-name", project.name),
    createTextElement("p", "project-owner", `Lead: ${project.owner}`),
  );

  projectMain.append(marker, projectDetails);

  const projectMeta = document.createElement("div");
  projectMeta.className = "project-meta";
  projectMeta.append(createStatusBadge(project.status));

  const progressLine = document.createElement("div");
  progressLine.className = "progress-line";

  const progressBar = document.createElement("div");
  progressBar.className = "progress-track";
  progressBar.setAttribute("role", "progressbar");
  progressBar.setAttribute("aria-label", `${project.name} progress`);
  progressBar.setAttribute("aria-valuemin", "0");
  progressBar.setAttribute("aria-valuemax", "100");
  progressBar.setAttribute("aria-valuenow", String(project.progress));

  const progressFill = document.createElement("span");
  progressFill.className = "progress-fill";
  progressFill.style.width = `${project.progress}%`;
  progressBar.append(progressFill);

  progressLine.append(
    progressBar,
    createTextElement("span", "progress-value", `${project.progress}%`),
  );

  const dueDate = document.createElement("time");
  dueDate.className = "project-due-date";
  dueDate.dateTime = project.dueDate;
  dueDate.textContent = `Due ${formatDisplayDate(project.dueDate)}`;

  projectMeta.append(progressLine, dueDate);
  card.append(projectMain, projectMeta);
  return card;
}

function getRelatedItem(activity) {
  if (activity.relatedType === "Project") {
    return dashboardData.projects.find((project) => project.id === activity.relatedId);
  }

  return dashboardData.tasks.find((task) => task.id === activity.relatedId);
}

function getActorInitials(actor) {
  return actor
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();
}

function createActivityItem(activity) {
  const item = document.createElement("li");
  item.className = "activity-item";

  const avatar = createTextElement(
    "span",
    "activity-avatar",
    getActorInitials(activity.actor),
  );
  avatar.setAttribute("aria-hidden", "true");

  const body = document.createElement("div");
  body.className = "activity-body";

  const description = document.createElement("p");
  description.className = "activity-description";
  description.append(
    createTextElement("strong", "activity-actor", activity.actor),
    document.createTextNode(` ${activity.action}`),
  );

  const relatedItem = getRelatedItem(activity);
  if (relatedItem) {
    description.append(
      document.createTextNode(" · "),
      createTextElement(
        "span",
        "activity-related",
        relatedItem.name || relatedItem.title,
      ),
    );
  }

  const time = document.createElement("time");
  time.className = "activity-time";
  time.dateTime = activity.occurredAt;
  time.textContent = formatDisplayDate(activity.occurredAt);

  body.append(description, time);
  item.append(avatar, body);
  return item;
}

function renderSummary() {
  const summary = getDashboardSummary();

  Object.entries(summary).forEach(([key, value]) => {
    requireElement(`[data-summary-value="${key}"]`).textContent = String(value);
  });

  requireElement("#project-summary-empty").hidden =
    dashboardData.projects.length > 0;
  requireElement("#task-summary-empty").hidden = dashboardData.tasks.length > 0;
}

function renderRecentProjects() {
  const list = requireElement("#recent-projects-list");
  const projects = getRecentProjects();
  list.replaceChildren(...projects.map(createProjectCard));
  requireElement("#projects-empty-state").hidden = projects.length > 0;
}

function renderRecentActivities() {
  const list = requireElement("#recent-activities-list");
  const activities = getRecentActivities();
  list.replaceChildren(...activities.map(createActivityItem));
  requireElement("#activities-empty-state").hidden = activities.length > 0;
}

function renderDashboard() {
  renderSummary();
  renderRecentProjects();
  renderRecentActivities();
}

function renderProfile() {
  requireElement("#profile-name").textContent = dashboardData.profile.displayName;
  requireElement("#profile-initials").textContent = dashboardData.profile.initials;
  requireElement("#profile-role").textContent = dashboardData.profile.role;
}

function setNavigationOpen(isOpen, returnFocus = false) {
  const sidebar = requireElement("#primary-sidebar");
  const toggle = requireElement("#nav-toggle");

  sidebar.classList.toggle("sidebar--open", isOpen);
  toggle.setAttribute("aria-expanded", String(isOpen));
  toggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation",
  );

  if (returnFocus) {
    toggle.focus();
  }
}

function initializeNavigation() {
  const toggle = requireElement("#nav-toggle");
  const sidebar = requireElement("#primary-sidebar");
  const navigation = requireElement("#primary-nav");
  const desktopViewport = window.matchMedia("(min-width: 64rem)");

  toggle.addEventListener("click", () => {
    setNavigationOpen(!sidebar.classList.contains("sidebar--open"));
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest('a[aria-current="page"]')) {
      setNavigationOpen(false);
      window.requestAnimationFrame(() => toggle.focus());
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && sidebar.classList.contains("sidebar--open")) {
      setNavigationOpen(false, true);
    }
  });

  desktopViewport.addEventListener("change", (event) => {
    if (event.matches) {
      setNavigationOpen(false);
    }
  });
}

function initializeApp() {
  initializeNavigation();

  try {
    dashboardData = dashboardStorage.load();
  } catch (error) {
    if (!(error instanceof DashboardStorageError)) {
      throw error;
    }

    const storageError = requireElement("#storage-error");
    storageError.textContent = error.message;
    storageError.hidden = false;
    requireElement("#dashboard").hidden = true;
    requireElement("#profile-display").hidden = true;
    console.error(error);
    return;
  }

  renderProfile();
  renderDashboard();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeApp, { once: true });
} else {
  initializeApp();
}
