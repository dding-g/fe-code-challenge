type Props = {
  title: string;
  description: string;
};
export function ContentTitle({ title, description }: Props) {
  return (
    <div className="space-y-2">
      <h2 className="text-2xl font-bold p-0 m-0">{title}</h2>
      <p className="text-sm text-gray-500 p-0 m-0">{description}</p>
    </div>
  );
}
