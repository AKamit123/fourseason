'use client';

import React, { useState } from 'react';
import { PageLayout } from '@/components/PageLayout';
import { InventoryStudio } from '@/components/InventoryStudio';
import { AiGenerationModal } from '@/components/AiGenerationModal';
import { ProposalDeckModal } from '@/components/ProposalDeckModal';

export default function StudioPage() {
  const [aiGenOpen, setAiGenOpen] = useState(false);
  const [aiSelectedItems, setAiSelectedItems] = useState<any[]>([]);
  const [proposalOpen, setProposalOpen] = useState(false);
  const [proposalItems, setProposalItems] = useState<any[]>([]);
  const [proposalAiImage, setProposalAiImage] = useState<string | null>(null);
  const [proposalPricing, setProposalPricing] = useState<any | null>(null);

  return (
    <PageLayout>
      {({ openRfq }) => (
        <>
          <InventoryStudio
            onTriggerAiGeneration={(items) => {
              setAiSelectedItems(items);
              setAiGenOpen(true);
            }}
            onOpenProposalDeck={(items, pricing) => {
              setProposalItems(items);
              setProposalPricing(pricing || null);
              setProposalAiImage(null);
              setProposalOpen(true);
            }}
            onOpenRfqWithCart={(cartItems, pricingBreakdown) => openRfq({ cartItems, pricingBreakdown })}
          />
          <AiGenerationModal
            isOpen={aiGenOpen}
            onClose={() => setAiGenOpen(false)}
            selectedItems={aiSelectedItems}
            onOpenProposalDeck={(aiImgUrl) => {
              setProposalItems(aiSelectedItems);
              setProposalAiImage(aiImgUrl);
              setAiGenOpen(false);
              setProposalOpen(true);
            }}
          />
          <ProposalDeckModal
            isOpen={proposalOpen}
            onClose={() => setProposalOpen(false)}
            selectedItems={proposalItems}
            initialAiImageUrl={proposalAiImage}
            pricingBreakdown={proposalPricing}
          />
        </>
      )}
    </PageLayout>
  );
}
