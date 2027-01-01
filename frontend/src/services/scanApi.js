import axios from "axios";

const API = "http://127.0.0.1:8000";

// ----------------------
// Get Latest Scan
// ----------------------

export async function getScanResults() {
  const response = await axios.get(`${API}/scan`);
  return response.data;
}

// ----------------------
// Run New Scan
// ----------------------

export async function runScan(target, scanType = "-A") {
  const response = await axios.post(`${API}/run-scan`, {
    target,
    scanType,
  });

  return response.data;
}

// ----------------------
// Extract Vulnerabilities
// ----------------------

export async function getVulnerabilities() {
  const scan = await getScanResults();

  if (!scan.success) {
    return [];
  }

  const vulnerabilities = [];

  scan.hosts.forEach((host) => {
    host.ports.forEach((port) => {

      // Get first matching CVE
      const vuln =
        port.vulnerabilities && port.vulnerabilities.length > 0
          ? port.vulnerabilities[0]
          : null;

      vulnerabilities.push({

        ip: host.ip,

        hostname: host.hostname,

        service: port.product || port.service,

        version: port.version || "-",

        cve: vuln ? vuln.cve : "N/A",

        severity: vuln ? vuln.severity : "Info",

        cvss: vuln ? vuln.cvss : 0,

        recommendation: vuln
          ? vuln.description
          : "No recommendation available.",

      });

    });
  });

  return vulnerabilities;
}
// ----------------------
// Scan History
// ----------------------

export async function getScanHistory() {
  const response = await axios.get(`${API}/scan-history`);
  return response.data;
}

// ----------------------
// Download Report
// ----------------------

export function downloadReport() {
  window.open(`${API}/report`, "_blank");
}

// ----------------------
// Assets
// ----------------------

export async function getAssets() {
  const response = await axios.get(`${API}/scan`);
  return response.data;
}