import { useState } from "react";
import { merchantsData } from "./data";

export interface Offer {
  type: "cashback" | "points";
  value: string;
  upto: string;
}

export interface Merchant {
  id: string;
  name: string;
  logo: string | null;
  logoBlurhash?: string;
  category: "shop" | "restaurant" | "fitness" | "arts";
  street: string;
  distance: string;
  status: "Open" | "closed";
  rating: number;
  exclusive: boolean;
  offersLeft?: number | null;
  offerEnd?: string;
  offers: Offer[];
  latitude: number;
  longitude: number;
  imageUrl: string | null;
  blurhash?: string;
}

export function useNavigationData() {
  const [allMerchants, setAllMerchants] = useState<Merchant[]>(merchantsData);
  const [selectedMerchant, setSelectedMerchant] = useState<Merchant | null>(
    null
  );

  return {
    allMerchants,
    selectedMerchant,
    setSelectedMerchant,
  };
}
