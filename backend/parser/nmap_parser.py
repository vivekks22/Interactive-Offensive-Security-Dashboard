import xmltodict
from database.cve_database import CVE_DATABASE


def ensure_list(item):
    if item is None:
        return []
    if isinstance(item, list):
        return item
    return [item]


def parse_nmap(xml_file):

    with open(xml_file, "r", encoding="utf-8") as f:
        data = xmltodict.parse(f.read())

    nmap = data.get("nmaprun", {})
    hosts = ensure_list(nmap.get("host"))

    parsed_hosts = []

    total_open_ports = 0
    critical_services = 0

    for host in hosts:

        # ------------------------
        # Address Information
        # ------------------------

        addresses = ensure_list(host.get("address"))

        ip = "Unknown"
        mac = "Unknown"
        vendor = "Unknown"

        for addr in addresses:

            if addr.get("@addrtype") == "ipv4":
                ip = addr.get("@addr")

            elif addr.get("@addrtype") == "mac":
                mac = addr.get("@addr")
                vendor = addr.get("@vendor", "Unknown")

        # ------------------------
        # Hostname
        # ------------------------

        hostname = "Unknown"

        hostnames = host.get("hostnames")

        if hostnames:

            hostname_data = hostnames.get("hostname")

            if hostname_data:

                if isinstance(hostname_data, list):
                    hostname = hostname_data[0].get("@name", "Unknown")
                else:
                    hostname = hostname_data.get("@name", "Unknown")

        # ------------------------
        # Operating System
        # ------------------------

        os_name = "Unknown"

        os_block = host.get("os")

        if os_block:

            osmatch = os_block.get("osmatch")

            if osmatch:

                if isinstance(osmatch, list):
                    os_name = osmatch[0].get("@name", "Unknown")
                else:
                    os_name = osmatch.get("@name", "Unknown")

        # ------------------------
        # Open Ports
        # ------------------------

        ports_data = host.get("ports", {})
        ports = ensure_list(ports_data.get("port"))

        open_ports = []

        for port in ports:

            state = port.get("state", {}).get("@state")

            if state != "open":
                continue

            service = port.get("service", {})

            service_name = service.get("@name", "")
            product = service.get("@product", "")
            version = service.get("@version", "")
            port_number = port.get("@portid")

            # ------------------------
            # CVE Lookup
            # ------------------------

            vulnerabilities = []

            service_key = service_name.lower()

            if service_key in CVE_DATABASE:
                vulnerabilities = CVE_DATABASE[service_key]

            elif product:

                product_key = product.lower()

                for key in CVE_DATABASE:

                    if key in product_key:
                        vulnerabilities = CVE_DATABASE[key]
                        break

            # ------------------------
            # Store Port
            # ------------------------

            open_ports.append({

                "port": port_number,
                "service": service_name,
                "product": product,
                "version": version,
                "vulnerabilities": vulnerabilities

            })

            total_open_ports += 1

            if service_name.lower() in [
                "http",
                "ftp",
                "rpcbind",
                "mysql",
                "telnet",
                "smb"
            ]:
                critical_services += 1

        # ------------------------
        # Risk Score
        # ------------------------

        risk = 0

        for p in open_ports:

            for vuln in p["vulnerabilities"]:

                severity = vuln["severity"]

                if severity == "Critical":
                    risk += 25

                elif severity == "High":
                    risk += 15

                elif severity == "Medium":
                    risk += 8

                elif severity == "Low":
                    risk += 3

        risk = min(risk, 100)

        parsed_hosts.append({

            "ip": ip,
            "hostname": hostname,
            "mac": mac,
            "vendor": vendor,
            "os": os_name,
            "ports": open_ports,
            "risk": risk

        })

    # ------------------------
    # Summary
    # ------------------------

    summary = {

        "active_hosts": len(parsed_hosts),
        "open_ports": total_open_ports,
        "critical_services": critical_services,
        "risk_score": max(
            [host["risk"] for host in parsed_hosts],
            default=0
        )

    }

    return {

        "success": True,
        "summary": summary,
        "hosts": parsed_hosts

    }