import { Card, Divider } from "@mui/material";

type StatCardProps = {
  title: string;
  description: string;
  value: string | number;
  icon: React.ReactNode;
  percent: string | number;
};

export function StatCard({
  title,
  description,
  value,
  icon,
  percent,
}: StatCardProps) {
  return (
    <Card className="border border-slate-200 p-4">
      <div className="flex flex-col justify-between gap-2">
        <div
          id="cardHeader"
          className="flex flex-row-reverse items-center justify-between pb-2"
        >
          <div>
            <h1 id="cardTitle" className="text-sm font-medium text-zinc-700">
              {title}
            </h1>
          </div>

          <h2 className="font-extrabold text-xl text-black">{value}</h2>
        </div>

        <Divider />

        {/* <div id="cardContent" className="px-5">
        <p className="text-3xl font-bold select-none tracking-tight">{value}</p>
        <AssignmentIcon />
      </div> */}

        <div id="cardContent" className="mt-2">
          <div className="w-full flex flex-row items-center justify-between bg-black p-4 rounded-sm">
            <div className="flex flex-col-reverse">
              <h1 id="cardSubTitle" className="text-base font-bold text-white ">
                {title}
              </h1>
              <h2
                id="cardDescription"
                className="text-sm font-medium text-white/70"
              >
                {description}
              </h2>
            </div>

            <div className="flex items-center justify-between gap-2">
              <p className="text-white">{percent}%</p>
              {icon}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
