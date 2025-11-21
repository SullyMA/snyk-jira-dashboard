import fetch from "node-fetch";

export async function getVulnerabilities(orgId, projectId, token) {
  const res = await fetch(
    `https://api.snyk.io/rest/orgs/${orgId}/projects/${projectId}/issues?version=2024-08-12`,
    {
      headers: {
        "Authorization": `token ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  const data = await res.json();
  return data.data || [];
}
