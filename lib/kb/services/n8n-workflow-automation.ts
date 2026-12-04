import type { ServicePage } from "../types";

const page: ServicePage = {
  slug: "n8n-workflow-automation",
  id: "automation",
  title: "n8n Workflow Automation: Automate One Repetitive Task",
  description: "One repetitive workflow built end to end with n8n and connected to your tools through their APIs, with error handling and alerts so it never fails silently.",
  h1: "n8n workflow automation for one repetitive task",
  lead: "One workflow built end to end with n8n, with an AI step where it helps, connected to the tools you already use. It is for anyone who copies things between tools every day: leads, reports, notifications, data entry.",
  blocks: [
    { t: "h2", x: "What counts as one workflow" },
    { t: "p", x: "A workflow is something that starts on its own (a form is sent, a new row appears, a time of day arrives), does some steps in your tools, and ends with a result somebody wanted: a message, a report, a record in the right place. One workflow is one such chain from trigger to result. Several workflows are several pieces of work, each with its own scope." },
    { t: "p", x: "n8n is a workflow automation tool: you build the chain by connecting steps, one tool after another. It can be used as a hosted service or run on your own server, so where the data goes is a choice, not a surprise." },
    { t: "h2", x: "What is built, and how it is handed over" },
    {
      t: "ul",
      x: [
        "**The workflow itself,** built and tested from the trigger to the result.",
        "**Connections to your tools** through their APIs (accounts or API keys, shared safely).",
        "**Error handling and alerts,** so that when a step fails someone is told, instead of the workflow stopping without a sound.",
        "**A one-page description** of how it works and how to change it, so it does not depend on me to keep running.",
      ],
    },
    { t: "h2", x: "An AI step, only where it helps" },
    { t: "p", x: "Some steps are about words, not fields: sorting a message into a category, summarising a long text, drafting a first reply. That is where a language model can help, and the workflow can have a step for it. A workflow does not need one. If a rule can do the job, a rule is simpler, cheaper and easier to trust. When an AI step does affect results, [quality checks for the AI feature](/services/ai-feature-quality-testing) are the piece that tests it." },
    { t: "h2", x: "A real example: the Zong Health Scanner" },
    { t: "p", x: "The [Zong Health Scanner](/projects/zong-health-scanner) was built during a QA automation internship. Its scanner has an API, and an n8n workflow starts with a form and calls that API, so that non-developers can run a scan without touching any code. The scanner then emails one report. That is the shape of a good first workflow: a person asks in a simple way, and the result arrives where they already look." },
    { t: "h2", x: "When it is the wrong piece" },
    { t: "p", x: "Tools that offer no API or export cannot be connected, and several workflows at once are several pieces. A process that nobody can describe step by step, as it is done by hand today, is not ready to be automated: that description is the first thing I need from you." },
  ],
  faq: [
    {
      q: "What do I need to give you?",
      a: "A clear description of how the process works by hand today, and access to the tools involved (accounts or API keys, shared safely).",
    },
    {
      q: "What happens when a step fails?",
      a: "Error handling and alerts are part of the piece. A failed step raises an alert, so it does not fail silently.",
    },
    {
      q: "Can you automate several workflows at once?",
      a: "Each workflow is its own piece of work, with its own written scope, timeline and price. If you have several, tell me in your brief and we will plan them one after another.",
    },
    {
      q: "What if one of my tools has no API?",
      a: "Then it cannot be connected through this piece: tools that offer no API or export are not included. Tell me which tools are involved in your brief and I will say honestly whether it can work.",
    },
    {
      q: "How long does it take?",
      a: "Typically {time}. I confirm or adjust that after reading your brief and seeing which tools are involved.",
    },
  ],
  see: [
    { label: "Zong Health Scanner: the n8n form that starts a scan", href: "/projects/zong-health-scanner" },
    { label: "Quality checks for an AI step in a workflow", href: "/services/ai-feature-quality-testing" },
    { label: "A rough timeline from the project estimator", href: "/hire#estimate" },
  ],
};

export default page;
