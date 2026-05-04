interface CourseChipProps {
  name: string;
}

export function CourseChip({ name }: CourseChipProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg px-6 py-4 hover:border-blue-600 hover:bg-blue-50 transition-all cursor-pointer text-center">
      <span className="font-medium">{name}</span>
    </div>
  );
}
