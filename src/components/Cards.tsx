type CardsProps = {
  title: string;
  icon: React.ReactNode;
  onClick?: () => void;
};

export function Cards({ title, icon, onClick }: CardsProps) {
  return (
    <div
      className="rounded-2xl relative overflow-hidden bg-white border-2 border-gray-200 hover:border-black transition-all duration-300 cursor-pointer group hover:shadow-xl hover:-translate-y-1"
      onClick={onClick}

      // sx={{
      //   "&:hover": {
      //     backgroundColor: "black",
      //     color: "white",
      //   },
      // }}
    >
      <div className="flex flex-col items-center text-center p-8 gap-7">
        <div className="relative">
          <div className="absolute inset-0 bg-black rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
          <div className="relative p-8 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl group-hover:from-gray-800 group-hover:to-black transition-all duration-300">
            {icon}
          </div>
        </div>
        <div>
          <h3 className="text-gray-900 group-hover:text-black transition-colors duration-300">
            {title}
          </h3>

          <p className="text-xs text-gray-500 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Clique para cadastrar
          </p>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-gray-800 to-black transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
    </div>
  );
}
