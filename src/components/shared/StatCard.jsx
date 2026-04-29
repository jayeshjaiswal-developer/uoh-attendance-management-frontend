import { Card, CardContent } from "../ui/card";

const StatCard = ({ title, value, icon: Icon, color }) => (
  <Card className="overflow-hidden">
    <CardContent className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 uppercase">{title}</p>
          <h3 className="text-3xl font-bold mt-1 text-slate-900">{value}</h3>
        </div>
        <div className={`p-3 rounded-xl ${color}`}>
          <Icon className="text-white" size={24} />
        </div>
      </div>
    </CardContent>
  </Card>
);

export default StatCard;