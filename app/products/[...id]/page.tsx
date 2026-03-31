type Props = {
  params: Promise<{ id: number }>;
};

export default async function ProductDetailPage({ params }: Props) {
  const path = await params;
  console.log(path);

  return (
    <div>
      <h1>Product detail</h1>
    </div>
  );
}
