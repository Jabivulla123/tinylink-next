import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function getServerSideProps({ params }) {
  const { code } = params;

  const link = await prisma.link.findUnique({
    where: { code },
  });

  if (!link) {
    return {
      notFound: true,
    };
  }

  return {
    redirect: {
      destination: link.original,
      permanent: false,
    },
  };
}

export default function RedirectPage() {
  return <h1>Redirecting...</h1>;
}
