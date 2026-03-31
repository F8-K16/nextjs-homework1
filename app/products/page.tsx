import Button from "./Button";

type Props = {
  searchParams: Promise<{ status: string }>;
};

export default async function ProductsPage({ searchParams }: Props) {
  const { status } = await searchParams;
  return (
    <div>
      <h1 className="text-3xl">Product Page</h1>
      <p className="text-xl">Status: {status}</p>
      <Button />
    </div>
  );
}
