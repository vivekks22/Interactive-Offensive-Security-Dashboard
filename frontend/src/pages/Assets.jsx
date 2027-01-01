import { useEffect, useState } from "react";
import { getAssets } from "../services/scanApi";
import AssetTable from "../components/tables/AssetTable";

export default function Assets() {
  const [assets, setAssets] = useState([]);

  useEffect(() => {
    loadAssets();
  }, []);

  const loadAssets = async () => {
    try {
      const response = await getAssets();

      if (response.success) {
        const formatted = response.hosts.map((host) => ({
          ip: host.ip,
          hostname: host.hostname || "-",
          os: host.os || "Unknown",
          mac: host.mac || "-",
          vendor: host.vendor || "-",
          openPorts: host.ports?.length || 0,
        }));

        setAssets(formatted);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-8 text-white">
      <h1 className="text-3xl font-bold mb-2">
        Network Assets
      </h1>

      <p className="text-gray-400 mb-6">
        Inventory of all discovered hosts.
      </p>

      <AssetTable assets={assets} />
    </div>
  );
}