# Interactive Offensive Security Dashboard

An interactive, full-stack cybersecurity dashboard designed for network security assessment, vulnerability identification, risk analysis, and automated security reporting.

The application integrates Nmap with a FastAPI backend and a React-based frontend to transform network scan results into meaningful security insights through interactive visualizations.

## Features

- **Interactive Dashboard** – Visual representation of network security metrics.
- **Network Scanning** – Integrated Nmap-based network assessment.
- **Asset Discovery** – Identification of active hosts, operating systems, and network services.
- **Port and Service Analysis** – Visualization of open ports and detected services.
- **Vulnerability Assessment** – Identification of potential vulnerabilities using CVE mappings.
- **Risk Analysis** – Automated risk scoring and severity classification.
- **Network Topology** – Visual representation of discovered network assets.
- **Scan History** – Storage and management of previous scan results using SQLite.
- **PDF Reporting** – Automated generation of structured security assessment reports.
- **REST API** – Backend integration through FastAPI endpoints.
- **Responsive Interface** – Modern dashboard built using React and Tailwind CSS.

## Technology Stack

| Category | Technologies |
|----------|--------------|
| Frontend | React, JavaScript, Vite, Tailwind CSS |
| Backend | Python, FastAPI, Uvicorn |
| Database | SQLite |
| Security Tool | Nmap |
| Data Visualization | Recharts, Chart.js, Matplotlib |
| PDF Reporting | ReportLab |
| API Communication | Axios |
| Version Control | Git, GitHub |

## System Architecture

```mermaid
flowchart TD
    A[React Dashboard] --> B[FastAPI Backend]
    B --> C[Nmap Scanner]
    C --> D[XML Scan Results]
    D --> E[XML Parser]
    E --> F[Vulnerability Mapping and Risk Analysis]
    F --> G[SQLite Database]
    F --> H[Dashboard Visualization]
    F --> I[PDF Report Generation]
```

## Project Structure

```text
Interactive-Offensive-Security-Dashboard/
│
├── backend/
│   ├── app/
│   ├── database/
│   ├── parser/
│   ├── reports/
│   ├── vulnerability/
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Python 3.13
- Node.js and npm
- Nmap
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/vivekks22/Interactive-Offensive-Security-Dashboard.git
cd Interactive-Offensive-Security-Dashboard
```

### 2. Backend Setup

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```

The backend will be available at:

- API: http://127.0.0.1:8000
- API Documentation: http://127.0.0.1:8000/docs

### 3. Frontend Setup

Open a separate terminal in the project directory.

```bash
cd frontend
npm install
npm run dev
```

Open the application at:

http://localhost:5173

### 4. Nmap Configuration

Install Nmap before using the network scanning feature.

The current backend configuration expects Nmap at the following Windows installation path:

```text
C:\Program Files (x86)\Nmap\nmap.exe
```

If Nmap is installed in a different location, update the
Nmap path in `backend/app/main.py`.

The SQLite database is automatically initialized when
the backend starts.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Backend status |
| GET | `/health` | API health check |
| GET | `/scan` | Retrieve latest scan results |
| POST | `/run-scan` | Initiate an authorized network scan |
| GET | `/scan-history` | Retrieve scan history |
| GET | `/scan-history/{scan_id}` | Retrieve a specific scan |
| DELETE | `/scan-history/{scan_id}` | Delete a saved scan |
| GET | `/report` | Generate and download the latest PDF report |

## Future Enhancements

- Authentication and role-based access control
- Real-time vulnerability database integration
- Advanced vulnerability correlation
- Configurable security assessment profiles
- Historical risk comparison
- Docker-based deployment
- Enhanced security reporting and analytics

## Limitations

The current version is designed for local educational
and laboratory environments. Vulnerability mappings
indicate potential security issues and do not guarantee
that a system is vulnerable.

The application does not currently implement
authentication or role-based access control and should
not be exposed directly to the public internet.

## Ethical Use Disclaimer

This project is developed for educational purposes,
cybersecurity research, and authorized security testing.

Users must only perform security assessments on systems
they own or have explicit permission to test.

The developer is not responsible for unauthorized
or unlawful use of this application.

## Author

**Vivek K S**

MCA in Cybersecurity  
Amrita Vishwa Vidyapeetham

- GitHub: https://github.com/vivekks22

---

Developed as part of an MCA major project, combining
cybersecurity, full-stack development, network analysis,
and automated security reporting.