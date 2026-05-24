import { prisma } from "@/lib/db";

export default async function TestPage() {
  const voices = await prisma.voice.findMany();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <h1 className="text-2xl font-semibold">
        Voices ({voices.length})
      </h1>
      <ul>
        {voices.map((voice) => (
          <li key={voice.id}>{voice.name} - {voice.variant}</li>
        ))}
      </ul>
      
    </div>
  );
}