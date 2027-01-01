import { useEffect, useState } from "react";
import { getScanResults } from "../services/scanApi";
import TimelineCard from "../components/timeline/TimelineCard";

export default function Timeline() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    loadTimeline();
  }, []);

  const loadTimeline = async () => {
    try {
      const response = await getScanResults();

      if (!response.success) return;

      const host = response.hosts[0];

      let timeline = [];

      // Scan Started
      timeline.push({
        title: "Scan Started",
        description: `Security scan initiated against ${host.ip}`,
        color: "bg-cyan-500",
      });

      // Host Found
      timeline.push({
        title: "Host Discovered",
        description: `${host.hostname} (${host.ip}) identified.`,
        color: "bg-green-500",
      });

      // Open Ports
      host.ports.forEach((port) => {
        timeline.push({
          title: `Port ${port.port} Open`,
          description: `${port.service.toUpperCase()} service detected (${port.product || "Unknown Product"})`,
          color: "bg-blue-500",
        });
      });

      // Vulnerabilities
      let totalVulns = 0;

      host.ports.forEach((port) => {
        if (port.vulnerabilities) {
          totalVulns += port.vulnerabilities.length;
        }
      });

      timeline.push({
        title: "Vulnerability Assessment",
        description: `${totalVulns} vulnerabilities detected.`,
        color: "bg-orange-500",
      });

      // Risk
      timeline.push({
        title: "Risk Score Calculated",
        description: `Overall Risk Score: ${response.summary.risk_score}`,
        color: "bg-red-500",
      });

      // Report
      timeline.push({
        title: "Report Generated",
        description: "Security report successfully generated.",
        color: "bg-purple-500",
      });

      setEvents(timeline);

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-8 text-white">

      <h1 className="text-4xl font-bold mb-2">
        Scan Timeline
      </h1>

      <p className="text-gray-400 mb-8">
        Chronological timeline of the latest security scan.
      </p>

      <div className="space-y-6">
        {events.map((event, index) => (
          <TimelineCard
            key={index}
            title={event.title}
            description={event.description}
            color={event.color}
          />
        ))}
      </div>

    </div>
  );
}