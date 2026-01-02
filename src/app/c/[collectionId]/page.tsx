import React from "react";
import { Header } from "@/components/layout/Header";
import { Collection } from "@/types/collection";
import { fetchCollectionStats } from "@/services/videoDataService";
import OverviewTab from "@/components/tabs/OverviewTab";

interface PageProps {
  params: Promise<{
    collectionId: string;
  }>;
}

export default async function CollectionPage({ params }: PageProps) {
  const resolvedParams = await params;
  
  // Fetch real stats from Supabase
  const stats = await fetchCollectionStats();
  
  const collection: Collection = {
    id: resolvedParams.collectionId,
    name: "Growlark Analytics",
    description: "Social media content analytics dashboard",
    videoCount: stats.videoCount,
    accountCount: stats.accountCount,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header collection={collection} />
      
      <main className="flex-1 p-6">
        <OverviewTab />
      </main>
    </div>
  );
}
