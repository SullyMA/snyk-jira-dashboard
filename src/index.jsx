import ForgeUI, { render, IssuePanel, Text, Fragment, Table, Row, Cell, useEffect, useState } from '@forge/ui';
import { getVulnerabilities } from './snykClient';

const ORG_ID = process.env.SNYK_ORG_ID || "your-org-id-here";
const PROJECT_ID = process.env.SNYK_PROJECT_ID || "your-project-id-here";

const App = () => {
  const [vulns, setVulns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(async () => {
    try {
      const data = await getVulnerabilities(ORG_ID, PROJECT_ID);
      setVulns(data);
    } catch (error) {
      console.error("Error fetching vulnerabilities:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  if (loading) {
    return <Text>Loading Snyk vulnerabilities...</Text>;
  }

  if (!vulns.length) {
    return <Text>No vulnerabilities found for this project.</Text>;
  }

  return (
    <IssuePanel>
      <Text>Snyk Vulnerabilities:</Text>
      <Table>
        {vulns.map((v, index) => (
          <Row key={index}>
            <Cell>{v.title}</Cell>
            <Cell>{v.severity}</Cell>
            <Cell>{v.packageName}</Cell>
          </Row>
        ))}
      </Table>
    </IssuePanel>
  );
};

export const run = render(<App />);
