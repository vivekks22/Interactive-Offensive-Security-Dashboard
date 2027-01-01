import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";

const data = [
    { name: "Critical", value: 1 },
    { name: "High", value: 2 },
    { name: "Medium", value: 4 },
    { name: "Low", value: 6 },
];

const COLORS = [
    "#ff4d4f",
    "#ff7a00",
    "#f5c000",
    "#22c55e",
];

export default function SeverityChart() {
    return (
        <div className="bg-[#060b18] rounded-xl border border-cyan-500/20 p-6 shadow-lg h-[470px]">

            <h2 className="text-3xl font-bold text-cyan-400 mb-6">
                Vulnerability Severity
            </h2>

            <ResponsiveContainer width="100%" height="90%">

                <PieChart>

                    <Pie
                        data={data}
                        dataKey="value"
                        innerRadius={90}
                        outerRadius={140}
                        paddingAngle={3}
                    >

                        {data.map((entry, index) => (
                            <Cell
                                key={index}
                                fill={COLORS[index]}
                            />
                        ))}

                    </Pie>

                    <Tooltip />

                    <Legend />

                </PieChart>

            </ResponsiveContainer>

        </div>
    );
}