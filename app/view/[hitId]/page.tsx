import Link from "next/link";

export default async function View({
  params,
}: {
  params: Promise<{ hitId: string }>;
}) {
  const { hitId } = await params;
  return (
    <div>
      <Link href="/">Back to search</Link>
      <div>View {hitId}</div>
    </div>
  );
}
