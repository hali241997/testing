
import { Bitcoin, DollarSign, TrendingUp, Wallet } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { Card } from "@/components/ui/card";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const bitcoinData = [
  { time: "12:00", price: 43200 },
  { time: "13:00", price: 43500 },
  { time: "14:00", price: 43100 },
  { time: "15:00", price: 43800 },
  { time: "16:00", price: 43600 },
  { time: "17:00", price: 44200 },
  { time: "18:00", price: 44500 },
  { time: "19:00", price: 44100 },
  { time: "20:00", price: 44800 },
  { time: "21:00", price: 45200 },
];

const volumeData = [
  { name: "Mon", volume: 4000 },
  { name: "Tue", volume: 7000 },
  { name: "Wed", volume: 5500 },
  { name: "Thu", volume: 2800 },
  { name: "Fri", volume: 3200 },
  { name: "Sat", volume: 6000 },
  { name: "Sun", volume: 4200 },
];

const portfolioData = [
  { name: "Bitcoin", value: 45, color: "hsl(25, 95%, 55%)" },
  { name: "Ethereum", value: 30, color: "hsl(217, 91%, 60%)" },
  { name: "BNB", value: 15, color: "hsl(180, 80%, 50%)" },
  { name: "Others", value: 10, color: "hsl(260, 80%, 65%)" },
];

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Market Overview</h1>
        <p className="text-muted-foreground">Real-time cryptocurrency market data</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Bitcoin}
          iconColor="bg-warning/20 text-warning"
          label="Bitcoin Price"
          value="$43,287.50"
          change="4.8%"
          isPositive={true}
        />
        <StatCard
          icon={DollarSign}
          iconColor="bg-primary/20 text-primary"
          label="Market Cap"
          value="$2,287.30"
          change="3.2%"
          isPositive={true}
        />
        <StatCard
          icon={TrendingUp}
          iconColor="bg-accent/20 text-accent"
          label="24h Volume"
          value="$1.68T"
          change="2.1%"
          isPositive={true}
        />
        <StatCard
          icon={Wallet}
          iconColor="bg-success/20 text-success"
          label="Portfolio Value"
          value="$127,450"
          change="-1.2%"
          isPositive={false}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-semibold mb-1">Bitcoin Price Chart</h3>
              <p className="text-sm text-muted-foreground">Last 24 hour performance</p>
            </div>
            <div className="flex gap-2">
              {["1H", "1D", "1W", "1M", "1Y"].map((period) => (
                <button
                  key={period}
                  className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                    period === "1D"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={bitcoinData}>
              <defs>
                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 20%)" />
              <XAxis dataKey="time" stroke="hsl(217, 10%, 65%)" />
              <YAxis stroke="hsl(217, 10%, 65%)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(220, 20%, 12%)",
                  border: "1px solid hsl(220, 15%, 20%)",
                  borderRadius: "0.75rem",
                }}
              />
              <Line
                type="monotone"
                dataKey="price"
                stroke="hsl(217, 91%, 60%)"
                strokeWidth={2}
                fill="url(#colorPrice)"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h3 className="text-xl font-semibold mb-1">Portfolio Distribution</h3>
          <p className="text-sm text-muted-foreground mb-6">Asset allocation</p>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={portfolioData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                label={(entry) => `${entry.value}%`}
              >
                {portfolioData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(220, 20%, 12%)",
                  border: "1px solid hsl(220, 15%, 20%)",
                  borderRadius: "0.75rem",
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-1">Trading Volume</h3>
        <p className="text-sm text-muted-foreground mb-6">7-day trading activity</p>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={volumeData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 20%)" />
            <XAxis dataKey="name" stroke="hsl(217, 10%, 65%)" />
            <YAxis stroke="hsl(217, 10%, 65%)" />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(220, 20%, 12%)",
                border: "1px solid hsl(220, 15%, 20%)",
                borderRadius: "0.75rem",
              }}
            />
            <Bar dataKey="volume" fill="hsl(180, 80%, 50%)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
};

export default Dashboard;
