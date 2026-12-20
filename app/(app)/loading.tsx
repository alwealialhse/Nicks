export default function AppLoading() {
  return (
    <div className="space-y-4 pt-2">
      <div className="skeleton h-8 w-40 rounded-full" />
      <div className="skeleton h-[190px] w-full rounded-[28px]" />
      <div className="flex gap-3">
        <div className="skeleton h-[92px] w-1/3 rounded-2xl" />
        <div className="skeleton h-[92px] w-1/3 rounded-2xl" />
        <div className="skeleton h-[92px] w-1/3 rounded-2xl" />
      </div>
      <div className="space-y-3">
        <div className="skeleton h-[150px] w-full rounded-3xl" />
        <div className="skeleton h-[150px] w-full rounded-3xl" />
      </div>
    </div>
  );
}
